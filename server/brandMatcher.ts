import { db } from "./db";
import { brandCategories } from "@shared/schema";
import { LUXURY_BRAND_MASTER_LIST } from "./brand-builder";

interface BrandMatch {
  brandId: number;
  brandName: string;
  nyckelFunctionId: string | null;
  confidence: number;
  matchMethod: 'exact' | 'alias' | 'fuzzy' | 'contains';
}

const BRAND_ALIASES: Record<string, string[]> = {
  "Louis Vuitton": ["LV", "Vuitton", "Louis V", "LOUIS VUITTON"],
  "Gucci": ["GUCCI", "Guccio"],
  "Chanel": ["CHANEL", "Coco Chanel"],
  "Hermès": ["Hermes", "HERMES", "HERMÈS", "Hermés"],
  "Prada": ["PRADA"],
  "Dior": ["DIOR", "Christian Dior", "CD"],
  "Fendi": ["FENDI"],
  "Balenciaga": ["BALENCIAGA"],
  "Bottega Veneta": ["Bottega", "BV", "BOTTEGA VENETA"],
  "Celine": ["CELINE", "Céline", "CÉLINE"],
  "Saint Laurent": ["YSL", "Yves Saint Laurent", "SAINT LAURENT"],
  "Loewe": ["LOEWE"],
  "Rolex": ["ROLEX"],
  "Patek Philippe": ["Patek", "PATEK PHILIPPE", "PP"],
  "Audemars Piguet": ["AP", "Audemars", "AUDEMARS PIGUET"],
  "Omega": ["OMEGA"],
  "Cartier": ["CARTIER"],
  "IWC": ["IWC Schaffhausen"],
  "Breitling": ["BREITLING"],
  "TAG Heuer": ["Tag Heuer", "TAG HEUER", "Tag"],
  "Tudor": ["TUDOR"],
  "Cartier Jewelry": ["Cartier Ring", "Cartier Bracelet", "Cartier Necklace"],
  "Tiffany & Co": ["Tiffany", "TIFFANY", "Tiffanys", "Tiffany's"],
  "Van Cleef & Arpels": ["Van Cleef", "VCA", "Van Cleef Arpels"],
  "Bulgari": ["BVLGARI", "Bvlgari", "BULGARI"],
  "Chopard": ["CHOPARD"],
  "Christian Louboutin": ["Louboutin", "LOUBOUTIN", "Red Bottom", "Red Bottoms"],
  "Jimmy Choo": ["JIMMY CHOO", "Choo"],
  "Manolo Blahnik": ["Manolo", "MANOLO BLAHNIK", "Blahnik"],
  "Ray-Ban": ["RayBan", "Ray Ban", "RAY-BAN", "RAYBAN"],
  "Tom Ford Eyewear": ["Tom Ford", "TOM FORD"],
};

function normalizeString(s: string): string {
  return s.toLowerCase()
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/[ýÿ]/g, 'y')
    .replace(/[ñ]/g, 'n')
    .replace(/[ç]/g, 'c')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1] === a[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function similarityScore(a: string, b: string): number {
  const normA = normalizeString(a);
  const normB = normalizeString(b);
  if (normA === normB) return 1.0;
  const maxLen = Math.max(normA.length, normB.length);
  if (maxLen === 0) return 1.0;
  const distance = levenshteinDistance(normA, normB);
  return 1 - (distance / maxLen);
}

function getAllBrandNames(): string[] {
  const names: string[] = [];
  for (const category of LUXURY_BRAND_MASTER_LIST) {
    for (const brand of category.brands) {
      names.push(brand.name);
    }
  }
  return names;
}

export async function findMatchingBrand(inputBrand: string): Promise<BrandMatch | null> {
  if (!inputBrand || inputBrand.trim() === '' || inputBrand.toLowerCase() === 'unknown') {
    return null;
  }

  const allBrands = await db.select().from(brandCategories);
  if (allBrands.length === 0) return null;

  const normalizedInput = normalizeString(inputBrand);

  for (const brand of allBrands) {
    if (normalizeString(brand.name) === normalizedInput) {
      return {
        brandId: brand.id,
        brandName: brand.name,
        nyckelFunctionId: brand.nyckelFunctionId,
        confidence: 1.0,
        matchMethod: 'exact',
      };
    }
  }

  for (const [canonicalName, aliases] of Object.entries(BRAND_ALIASES)) {
    const aliasMatch = aliases.some(alias => normalizeString(alias) === normalizedInput);
    if (aliasMatch) {
      const brand = allBrands.find(b => normalizeString(b.name) === normalizeString(canonicalName));
      if (brand) {
        return {
          brandId: brand.id,
          brandName: brand.name,
          nyckelFunctionId: brand.nyckelFunctionId,
          confidence: 0.95,
          matchMethod: 'alias',
        };
      }
    }
  }

  for (const brand of allBrands) {
    const normBrand = normalizeString(brand.name);
    if (normalizedInput.includes(normBrand) || normBrand.includes(normalizedInput)) {
      const shorter = Math.min(normalizedInput.length, normBrand.length);
      const longer = Math.max(normalizedInput.length, normBrand.length);
      const containsConfidence = 0.7 + (0.2 * (shorter / longer));
      return {
        brandId: brand.id,
        brandName: brand.name,
        nyckelFunctionId: brand.nyckelFunctionId,
        confidence: Math.min(containsConfidence, 0.9),
        matchMethod: 'contains',
      };
    }
  }

  let bestMatch: BrandMatch | null = null;
  let bestScore = 0;
  const FUZZY_THRESHOLD = 0.65;

  for (const brand of allBrands) {
    const score = similarityScore(inputBrand, brand.name);
    if (score > bestScore && score >= FUZZY_THRESHOLD) {
      bestScore = score;
      bestMatch = {
        brandId: brand.id,
        brandName: brand.name,
        nyckelFunctionId: brand.nyckelFunctionId,
        confidence: score * 0.85,
        matchMethod: 'fuzzy',
      };
    }
  }

  for (const [canonicalName, aliases] of Object.entries(BRAND_ALIASES)) {
    for (const alias of aliases) {
      const score = similarityScore(inputBrand, alias);
      if (score > bestScore && score >= FUZZY_THRESHOLD) {
        const brand = allBrands.find(b => normalizeString(b.name) === normalizeString(canonicalName));
        if (brand) {
          bestScore = score;
          bestMatch = {
            brandId: brand.id,
            brandName: brand.name,
            nyckelFunctionId: brand.nyckelFunctionId,
            confidence: score * 0.8,
            matchMethod: 'fuzzy',
          };
        }
      }
    }
  }

  return bestMatch;
}

export function isKnownLuxuryBrand(brandName: string): boolean {
  const normalizedInput = normalizeString(brandName);
  const allNames = getAllBrandNames();

  for (const name of allNames) {
    if (normalizeString(name) === normalizedInput) return true;
  }

  for (const [_, aliases] of Object.entries(BRAND_ALIASES)) {
    if (aliases.some(alias => normalizeString(alias) === normalizedInput)) return true;
  }

  for (const name of allNames) {
    const normName = normalizeString(name);
    if (normalizedInput.includes(normName) || normName.includes(normalizedInput)) return true;
  }

  return false;
}
