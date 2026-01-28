import { db } from "./db";
import { brandCategories, brandLabels, trainingSamples } from "@shared/schema";
import { eq, and, isNull, sql } from "drizzle-orm";
import { serpApiClient } from "./serpApiClient";
import { nyckelClient } from "./nyckelClient";

export interface LuxuryBrand {
  name: string;
  category: string;
  products: string[];
}

export interface BrandCategory {
  name: string;
  brands: LuxuryBrand[];
}

export const LUXURY_BRAND_MASTER_LIST: BrandCategory[] = [
  {
    name: "Handbags",
    brands: [
      {
        name: "Louis Vuitton",
        category: "Handbags",
        products: [
          "Neverfull MM", "Neverfull GM", "Speedy 25", "Speedy 30", "Speedy 35",
          "Alma BB", "Alma PM", "Pochette Métis", "Favorite MM", "Artsy MM",
          "Graceful MM", "Totally MM", "Delightful MM", "Montaigne MM", "Capucines MM",
          "Twist MM", "Dauphine MM", "Petite Malle", "Trunk Clutch", "Multi Pochette"
        ]
      },
      {
        name: "Gucci",
        category: "Handbags",
        products: [
          "GG Marmont", "Dionysus", "Jackie 1961", "Ophidia GG", "Horsebit 1955",
          "Bamboo 1947", "GG Supreme", "Soho Disco", "Padlock", "Sylvie",
          "Zumi", "Rajah", "Arli", "GG Running", "Queen Margaret"
        ]
      },
      {
        name: "Chanel",
        category: "Handbags",
        products: [
          "Classic Flap Small", "Classic Flap Medium", "Classic Flap Jumbo", "2.55 Reissue",
          "Boy Bag", "Gabrielle", "19 Bag", "Coco Handle", "Deauville Tote",
          "GST (Grand Shopping Tote)", "Wallet on Chain", "Mini Flap", "Trendy CC", "Business Affinity"
        ]
      },
      {
        name: "Hermès",
        category: "Handbags",
        products: [
          "Birkin 25", "Birkin 30", "Birkin 35", "Birkin 40", "Kelly 25", "Kelly 28",
          "Kelly 32", "Kelly 35", "Constance 18", "Constance 24", "Evelyne PM", "Evelyne GM",
          "Picotin Lock PM", "Picotin Lock MM", "Garden Party 36", "Lindy 26", "Lindy 30", "Bolide 31"
        ]
      },
      {
        name: "Prada",
        category: "Handbags",
        products: [
          "Galleria Saffiano", "Re-Edition 2005", "Re-Edition 2000", "Cleo", "System",
          "Symbole", "Monochrome", "Odette", "Sidonie", "Cahier", "Panier", "Matinée"
        ]
      },
      {
        name: "Dior",
        category: "Handbags",
        products: [
          "Lady Dior Mini", "Lady Dior Small", "Lady Dior Medium", "Lady Dior Large",
          "Saddle Bag", "30 Montaigne", "Book Tote Small", "Book Tote Medium", "Book Tote Large",
          "Bobby", "Caro", "Diorama", "Diorissimo", "Miss Dior"
        ]
      },
      {
        name: "Fendi",
        category: "Handbags",
        products: [
          "Baguette", "Peekaboo ISeeU", "Peekaboo Mini", "First", "Fendigraphy",
          "Sunshine Shopper", "Mon Trésor", "By The Way", "Kan I", "Dotcom"
        ]
      },
      {
        name: "Balenciaga",
        category: "Handbags",
        products: [
          "City Bag", "Le Cagole", "Hourglass", "Neo Classic", "Papier A4",
          "BB Phone Holder", "Cash", "Everyday", "Triangle", "Cloud"
        ]
      },
      {
        name: "Bottega Veneta",
        category: "Handbags",
        products: [
          "Cassette", "Jodie", "Arco", "Pouch", "Padded Cassette",
          "Point", "Mount", "Andiamo", "Loop", "Sardine"
        ]
      },
      {
        name: "Celine",
        category: "Handbags",
        products: [
          "Luggage Mini", "Luggage Micro", "Luggage Nano", "Triomphe", "Classic Box",
          "Belt Bag", "Cabas Phantom", "Ava", "16", "Soft 16", "Romy"
        ]
      },
      {
        name: "Saint Laurent",
        category: "Handbags",
        products: [
          "Sac de Jour", "Loulou", "Kate", "Envelope", "Sunset",
          "College", "Niki", "Manhattan", "Le 5 à 7", "Cassandra"
        ]
      },
      {
        name: "Loewe",
        category: "Handbags",
        products: [
          "Puzzle", "Hammock", "Gate", "Flamenco", "Basket",
          "Balloon", "Amazona", "Goya", "Paseo", "Luna"
        ]
      }
    ]
  },
  {
    name: "Watches",
    brands: [
      {
        name: "Rolex",
        category: "Watches",
        products: [
          "Submariner Date", "Submariner No Date", "GMT-Master II", "Daytona", "Datejust 41",
          "Datejust 36", "Day-Date 40", "Explorer I", "Explorer II", "Yacht-Master 40",
          "Yacht-Master II", "Sky-Dweller", "Sea-Dweller", "Deepsea", "Air-King",
          "Oyster Perpetual 41", "Oyster Perpetual 36", "Milgauss", "Cellini"
        ]
      },
      {
        name: "Patek Philippe",
        category: "Watches",
        products: [
          "Nautilus 5711", "Nautilus 5712", "Aquanaut 5167", "Calatrava 5227",
          "Grand Complications 5270", "Annual Calendar 5396", "World Time 5231",
          "Perpetual Calendar 5327", "Twenty~4", "Gondolo"
        ]
      },
      {
        name: "Audemars Piguet",
        category: "Watches",
        products: [
          "Royal Oak 15500", "Royal Oak 15510", "Royal Oak Chronograph",
          "Royal Oak Offshore Diver", "Royal Oak Offshore Chronograph",
          "Code 11.59", "Millenary", "Royal Oak Concept"
        ]
      },
      {
        name: "Omega",
        category: "Watches",
        products: [
          "Speedmaster Professional Moonwatch", "Speedmaster Racing", "Seamaster 300M",
          "Seamaster Planet Ocean", "Seamaster Aqua Terra", "Seamaster Diver 300M",
          "Constellation", "De Ville Prestige", "De Ville Trésor"
        ]
      },
      {
        name: "Cartier",
        category: "Watches",
        products: [
          "Tank Française", "Tank Louis", "Tank Must", "Tank Américaine",
          "Santos de Cartier", "Santos-Dumont", "Ballon Bleu", "Panthère de Cartier",
          "Pasha de Cartier", "Drive de Cartier", "Clé de Cartier"
        ]
      },
      {
        name: "IWC",
        category: "Watches",
        products: [
          "Portugieser Chronograph", "Portugieser Automatic", "Pilot Mark XX",
          "Big Pilot", "Pilot Chronograph", "Portofino Automatic"
        ]
      },
      {
        name: "Breitling",
        category: "Watches",
        products: [
          "Navitimer B01", "Superocean Heritage", "Chronomat B01",
          "Avenger", "Premier", "Professional"
        ]
      },
      {
        name: "TAG Heuer",
        category: "Watches",
        products: [
          "Carrera Chronograph", "Monaco", "Aquaracer", "Formula 1", "Autavia"
        ]
      },
      {
        name: "Tudor",
        category: "Watches",
        products: [
          "Black Bay 58", "Black Bay GMT", "Black Bay Chrono", "Pelagos", "Royal"
        ]
      }
    ]
  },
  {
    name: "Jewelry",
    brands: [
      {
        name: "Cartier Jewelry",
        category: "Jewelry",
        products: [
          "Love Bracelet", "Love Ring", "Juste un Clou Bracelet", "Juste un Clou Ring",
          "Trinity Ring", "Panthère Ring", "Clash de Cartier", "Ecrou de Cartier"
        ]
      },
      {
        name: "Tiffany & Co",
        category: "Jewelry",
        products: [
          "Tiffany T", "Tiffany HardWear", "Tiffany Knot", "Return to Tiffany",
          "Tiffany Victoria", "Elsa Peretti Bean", "Elsa Peretti Open Heart", "Tiffany Lock"
        ]
      },
      {
        name: "Van Cleef & Arpels",
        category: "Jewelry",
        products: [
          "Alhambra Necklace", "Vintage Alhambra", "Sweet Alhambra", "Magic Alhambra",
          "Perlée Bracelet", "Frivole", "Cosmos", "Socrate"
        ]
      },
      {
        name: "Bulgari",
        category: "Jewelry",
        products: [
          "Serpenti Viper", "B.zero1", "Diva's Dream", "Serpenti Seduttori",
          "Parentesi", "Fiorever", "Allegra"
        ]
      },
      {
        name: "Chopard",
        category: "Jewelry",
        products: [
          "Happy Diamonds", "Ice Cube", "Happy Hearts", "L'Heure du Diamant"
        ]
      }
    ]
  },
  {
    name: "Shoes",
    brands: [
      {
        name: "Christian Louboutin",
        category: "Shoes",
        products: [
          "So Kate 120mm", "Pigalle 100mm", "Kate 85mm", "Iriza", "Follies Strass",
          "Lou Spikes", "Louis Junior", "Rantulow", "Fun Louis", "Simple Pump"
        ]
      },
      {
        name: "Jimmy Choo",
        category: "Shoes",
        products: [
          "Anouk", "Romy", "Love", "Bing", "Diamond Maxi", "Bon Bon"
        ]
      },
      {
        name: "Manolo Blahnik",
        category: "Shoes",
        products: [
          "BB Pump", "Hangisi", "Carolyne", "Maysale", "Lurum"
        ]
      },
      {
        name: "Gucci Shoes",
        category: "Shoes",
        products: [
          "Jordaan Loafer", "Princetown Mule", "Ace Sneaker", "Rhyton", "Screener"
        ]
      }
    ]
  },
  {
    name: "Eyewear",
    brands: [
      {
        name: "Ray-Ban",
        category: "Eyewear",
        products: [
          "Aviator Classic", "Wayfarer Original", "Wayfarer Folding", "Clubmaster",
          "Round Metal", "New Wayfarer", "Justin", "Erika"
        ]
      },
      {
        name: "Prada Eyewear",
        category: "Eyewear",
        products: [
          "PR 17WS", "PR 14ZS", "PR 01OS", "PR 25XS", "PR Linea Rossa"
        ]
      },
      {
        name: "Gucci Eyewear",
        category: "Eyewear",
        products: [
          "GG0036S", "GG0083S", "GG0062S", "GG0416SK", "GG1134S"
        ]
      },
      {
        name: "Tom Ford Eyewear",
        category: "Eyewear",
        products: [
          "Jennifer", "Whitney", "Anoushka", "Leo", "Selby"
        ]
      }
    ]
  },
  {
    name: "Accessories",
    brands: [
      {
        name: "Louis Vuitton Accessories",
        category: "Accessories",
        products: [
          "Zippy Wallet", "Victorine Wallet", "Sarah Wallet", "Capucines Wallet",
          "Initiales Belt", "LV Circle Belt", "Bandeau Scarf", "Monogram Shawl",
          "Keepall 45", "Keepall 50", "Keepall 55", "Horizon 55 Luggage"
        ]
      },
      {
        name: "Hermès Accessories",
        category: "Accessories",
        products: [
          "H Belt", "Collier de Chien Belt", "Béarn Wallet", "Dogon Wallet",
          "Carré Silk Scarf", "Twilly", "Maxi Twilly", "Silk Tie"
        ]
      },
      {
        name: "Gucci Accessories",
        category: "Accessories",
        products: [
          "GG Marmont Belt", "Interlocking G Belt", "GG Supreme Wallet",
          "Ophidia Card Case", "GG Wool Scarf"
        ]
      }
    ]
  }
];

export function getTotalBrandsCount(): number {
  return LUXURY_BRAND_MASTER_LIST.reduce((acc, cat) => acc + cat.brands.length, 0);
}

export function getTotalProductsCount(): number {
  return LUXURY_BRAND_MASTER_LIST.reduce((acc, cat) => 
    acc + cat.brands.reduce((pAcc, brand) => pAcc + brand.products.length, 0), 0);
}

export function getTotalLabelsCount(): number {
  return getTotalProductsCount() * 2;
}

export interface BuildProgress {
  phase: string;
  currentItem: string;
  completed: number;
  total: number;
  log: string[];
}

export async function buildBrandDatabase(
  onProgress: (progress: BuildProgress) => void
): Promise<{ brandsCreated: number; labelsCreated: number; skipped: number }> {
  const progress: BuildProgress = {
    phase: "Initializing",
    currentItem: "",
    completed: 0,
    total: getTotalProductsCount() * 2,
    log: []
  };
  
  let brandsCreated = 0;
  let labelsCreated = 0;
  let skipped = 0;
  
  for (const category of LUXURY_BRAND_MASTER_LIST) {
    progress.phase = `Processing ${category.name}`;
    progress.log.push(`\n=== ${category.name.toUpperCase()} ===`);
    onProgress({ ...progress });
    
    for (const brand of category.brands) {
      progress.currentItem = brand.name;
      progress.log.push(`\nBrand: ${brand.name}`);
      onProgress({ ...progress });
      
      const existingBrand = await db.select().from(brandCategories)
        .where(eq(brandCategories.name, brand.name));
      
      let brandId: number;
      
      if (existingBrand.length > 0) {
        brandId = existingBrand[0].id;
        progress.log.push(`  ✓ Brand exists (ID: ${brandId})`);
      } else {
        const [newBrand] = await db.insert(brandCategories).values({
          name: brand.name,
          description: `${brand.category} - Luxury brand for authentication training`,
          sampleCount: 0
        }).returning();
        brandId = newBrand.id;
        brandsCreated++;
        progress.log.push(`  + Created brand (ID: ${brandId})`);
      }
      onProgress({ ...progress });
      
      for (const product of brand.products) {
        const realLabelName = `${brand.name} ${product} - Real`;
        const fakeLabelName = `${brand.name} ${product} - Fake`;
        
        const existingRealLabel = await db.select().from(brandLabels)
          .where(and(
            eq(brandLabels.name, realLabelName),
            eq(brandLabels.brandId, brandId)
          ));
        
        if (existingRealLabel.length === 0) {
          // Create label in Nyckel first
          let nyckelLabelId: string | null = null;
          try {
            const nyckelLabel = await nyckelClient.createLabel(realLabelName);
            nyckelLabelId = nyckelLabel.id;
            progress.log.push(`    + ${product} (Real) - Nyckel ID: ${nyckelLabelId}`);
          } catch (err) {
            progress.log.push(`    ! ${product} (Real) - Nyckel create failed: ${(err as Error).message}`);
          }
          
          await db.insert(brandLabels).values({
            name: realLabelName,
            brandId: brandId,
            isAuthentic: true,
            category: product,
            nyckelLabelId: nyckelLabelId
          });
          labelsCreated++;
        } else {
          skipped++;
          progress.log.push(`    ✓ ${product} (Real) exists`);
        }
        progress.completed++;
        onProgress({ ...progress });
        
        const existingFakeLabel = await db.select().from(brandLabels)
          .where(and(
            eq(brandLabels.name, fakeLabelName),
            eq(brandLabels.brandId, brandId)
          ));
        
        if (existingFakeLabel.length === 0) {
          // Create label in Nyckel first
          let nyckelLabelId: string | null = null;
          try {
            const nyckelLabel = await nyckelClient.createLabel(fakeLabelName);
            nyckelLabelId = nyckelLabel.id;
            progress.log.push(`    + ${product} (Fake) - Nyckel ID: ${nyckelLabelId}`);
          } catch (err) {
            progress.log.push(`    ! ${product} (Fake) - Nyckel create failed: ${(err as Error).message}`);
          }
          
          await db.insert(brandLabels).values({
            name: fakeLabelName,
            brandId: brandId,
            isAuthentic: false,
            category: product,
            nyckelLabelId: nyckelLabelId
          });
          labelsCreated++;
        } else {
          skipped++;
          progress.log.push(`    ✓ ${product} (Fake) exists`);
        }
        progress.completed++;
        onProgress({ ...progress });
      }
    }
  }
  
  progress.phase = "Complete";
  progress.log.push(`\n=== SUMMARY ===`);
  progress.log.push(`Brands created: ${brandsCreated}`);
  progress.log.push(`Labels created: ${labelsCreated}`);
  progress.log.push(`Skipped (already exist): ${skipped}`);
  onProgress({ ...progress });
  
  return { brandsCreated, labelsCreated, skipped };
}

export function getMasterListPlan(): string[] {
  const plan: string[] = [];
  plan.push("=== LUXURY BRAND DATABASE BUILD PLAN ===");
  plan.push(`Total Categories: ${LUXURY_BRAND_MASTER_LIST.length}`);
  plan.push(`Total Brands: ${getTotalBrandsCount()}`);
  plan.push(`Total Products: ${getTotalProductsCount()}`);
  plan.push(`Total Labels to Create: ${getTotalLabelsCount()} (Real + Fake for each product)`);
  plan.push("");
  
  for (const category of LUXURY_BRAND_MASTER_LIST) {
    plan.push(`\n${category.name.toUpperCase()}`);
    plan.push("-".repeat(40));
    for (const brand of category.brands) {
      plan.push(`  ${brand.name} (${brand.products.length} products)`);
      for (const product of brand.products) {
        plan.push(`    • ${product} → Real + Fake labels`);
      }
    }
  }
  
  return plan;
}

// Helper function to delay execution (rate limiting)
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export interface ImagePopulationProgress {
  phase: string;
  total: number;
  completed: number;
  currentItem: string;
  log: string[];
  imagesAdded: number;
  errors: number;
}

export interface ImagePopulationResult {
  labelsProcessed: number;
  imagesAdded: number;
  errors: number;
  skipped: number;
}

// Populate real labels with images from SERP API
export async function populateLabelImages(
  onProgress: (progress: ImagePopulationProgress) => void,
  options: {
    delayMs?: number;       // Delay between SERP API calls (default 2000ms)
    imagesPerLabel?: number; // Number of images to fetch per label (default 3)
    maxLabels?: number;      // Maximum labels to process (0 = all, for testing)
  } = {}
): Promise<ImagePopulationResult> {
  const delayMs = options.delayMs || 2000;
  const imagesPerLabel = options.imagesPerLabel || 3;
  const maxLabels = options.maxLabels || 0;

  const progress: ImagePopulationProgress = {
    phase: "Initializing",
    total: 0,
    completed: 0,
    currentItem: "",
    log: [],
    imagesAdded: 0,
    errors: 0
  };

  progress.log.push("=== SERP API IMAGE POPULATION ===");
  progress.log.push(`Delay between requests: ${delayMs}ms`);
  progress.log.push(`Images per label: ${imagesPerLabel}`);
  onProgress({ ...progress });

  // Get all real labels that don't have any training samples yet
  const realLabelsQuery = db
    .select({
      id: brandLabels.id,
      name: brandLabels.name,
      brandId: brandLabels.brandId,
      category: brandLabels.category,
    })
    .from(brandLabels)
    .where(eq(brandLabels.isAuthentic, true));

  const allRealLabels = await realLabelsQuery;
  
  // Filter out labels that already have images
  const labelsWithImages = await db
    .select({ labelId: trainingSamples.labelId })
    .from(trainingSamples)
    .groupBy(trainingSamples.labelId);
  
  const labelsWithImagesSet = new Set(labelsWithImages.map(l => l.labelId));
  const labelsNeedingImages = allRealLabels.filter(l => !labelsWithImagesSet.has(l.id));

  // Apply maxLabels limit if set
  const labelsToProcess = maxLabels > 0 
    ? labelsNeedingImages.slice(0, maxLabels) 
    : labelsNeedingImages;

  progress.total = labelsToProcess.length;
  progress.log.push(`\nFound ${allRealLabels.length} real labels total`);
  progress.log.push(`Labels already have images: ${labelsWithImagesSet.size}`);
  progress.log.push(`Labels needing images: ${labelsNeedingImages.length}`);
  progress.log.push(`Will process: ${labelsToProcess.length} labels`);
  progress.log.push("");
  onProgress({ ...progress });

  let imagesAdded = 0;
  let errors = 0;
  let skipped = 0;

  for (let i = 0; i < labelsToProcess.length; i++) {
    const label = labelsToProcess[i];
    progress.currentItem = label.name;
    progress.completed = i;
    
    // Extract brand name and product from label name (format: "Brand Name Product - Real")
    const labelParts = label.name.replace(" - Real", "").trim();
    const searchQuery = `${labelParts} authentic original`;

    progress.log.push(`\n[${i + 1}/${labelsToProcess.length}] ${label.name}`);
    progress.log.push(`  Search: "${searchQuery}"`);
    onProgress({ ...progress });

    try {
      // Query SERP API for images
      const imageResults = await serpApiClient.searchGoogleImages(searchQuery, imagesPerLabel);
      
      if (imageResults.length === 0) {
        progress.log.push(`  ⚠ No images found`);
        skipped++;
      } else {
        // Store each image as a training sample
        for (const img of imageResults) {
          try {
            await db.insert(trainingSamples).values({
              labelId: label.id,
              imageUrl: img.original || img.thumbnail,
            });
            imagesAdded++;
          } catch (insertError) {
            progress.log.push(`  ⚠ Failed to save image: ${(insertError as Error).message}`);
          }
        }
        progress.log.push(`  ✓ Added ${imageResults.length} images`);
        progress.imagesAdded = imagesAdded;
      }
    } catch (error) {
      const errorMsg = (error as Error).message;
      progress.log.push(`  ✗ SERP API error: ${errorMsg}`);
      errors++;
      progress.errors = errors;
      
      // If we hit rate limits, increase delay and continue
      if (errorMsg.includes('429') || errorMsg.toLowerCase().includes('rate')) {
        progress.log.push(`  ⏳ Rate limit hit, waiting extra 5 seconds...`);
        await delay(5000);
      }
    }

    onProgress({ ...progress });

    // Add delay between requests to avoid rate limits
    if (i < labelsToProcess.length - 1) {
      await delay(delayMs);
    }
  }

  progress.phase = "Complete";
  progress.completed = labelsToProcess.length;
  progress.log.push(`\n=== IMAGE POPULATION SUMMARY ===`);
  progress.log.push(`Labels processed: ${labelsToProcess.length}`);
  progress.log.push(`Images added: ${imagesAdded}`);
  progress.log.push(`Errors: ${errors}`);
  progress.log.push(`Skipped (no images found): ${skipped}`);
  onProgress({ ...progress });

  return {
    labelsProcessed: labelsToProcess.length,
    imagesAdded,
    errors,
    skipped
  };
}

// Get count of labels needing images
export async function getLabelsNeedingImagesCount(): Promise<{ total: number; needImages: number; haveImages: number }> {
  const allRealLabels = await db
    .select({ id: brandLabels.id })
    .from(brandLabels)
    .where(eq(brandLabels.isAuthentic, true));

  const labelsWithImages = await db
    .select({ labelId: trainingSamples.labelId })
    .from(trainingSamples)
    .groupBy(trainingSamples.labelId);

  const haveImages = labelsWithImages.length;
  const total = allRealLabels.length;
  const needImages = total - haveImages;

  return { total, needImages, haveImages };
}

// Background job state
let isRunningBackgroundJob = false;
let backgroundJobProgress: ImagePopulationProgress | null = null;

export function getBackgroundJobStatus() {
  return {
    isRunning: isRunningBackgroundJob,
    progress: backgroundJobProgress
  };
}

// Fully automated image population - runs through ALL labels with 25 images each
export async function runFullAutomatedImagePopulation(): Promise<void> {
  if (isRunningBackgroundJob) {
    console.log("Background job already running, skipping...");
    return;
  }

  isRunningBackgroundJob = true;
  const IMAGES_PER_LABEL = 25; // 20-30 range, using 25
  const DELAY_MS = 2500; // 2.5 seconds between requests to be safe

  backgroundJobProgress = {
    phase: "Starting automated image population...",
    total: 0,
    completed: 0,
    currentItem: "",
    log: [],
    imagesAdded: 0,
    errors: 0
  };

  console.log("=== STARTING FULLY AUTOMATED IMAGE POPULATION ===");
  console.log(`Images per label: ${IMAGES_PER_LABEL}`);
  console.log(`Delay between requests: ${DELAY_MS}ms`);

  try {
    // Get all real labels (include nyckelLabelId for Nyckel sync)
    const allRealLabels = await db
      .select({
        id: brandLabels.id,
        name: brandLabels.name,
        brandId: brandLabels.brandId,
        category: brandLabels.category,
        nyckelLabelId: brandLabels.nyckelLabelId,
      })
      .from(brandLabels)
      .where(eq(brandLabels.isAuthentic, true));

    // Get labels that already have sufficient images (25+)
    const labelsWithSufficientImages = await db
      .select({ 
        labelId: trainingSamples.labelId,
        count: sql<number>`count(*)::int`
      })
      .from(trainingSamples)
      .groupBy(trainingSamples.labelId);

    const sufficientImagesSet = new Set(
      labelsWithSufficientImages
        .filter(l => l.count >= IMAGES_PER_LABEL)
        .map(l => l.labelId)
    );

    const labelsNeedingImages = allRealLabels.filter(l => !sufficientImagesSet.has(l.id));

    backgroundJobProgress.total = labelsNeedingImages.length;
    backgroundJobProgress.log.push(`Total real labels: ${allRealLabels.length}`);
    backgroundJobProgress.log.push(`Labels already complete (${IMAGES_PER_LABEL}+ images): ${sufficientImagesSet.size}`);
    backgroundJobProgress.log.push(`Labels to process: ${labelsNeedingImages.length}`);
    backgroundJobProgress.log.push(`Estimated time: ~${Math.round((labelsNeedingImages.length * (DELAY_MS + 1500)) / 60000)} minutes`);
    backgroundJobProgress.log.push("");

    console.log(`Processing ${labelsNeedingImages.length} labels...`);

    let imagesAdded = 0;
    let errors = 0;

    for (let i = 0; i < labelsNeedingImages.length; i++) {
      const label = labelsNeedingImages[i];
      backgroundJobProgress.currentItem = label.name;
      backgroundJobProgress.completed = i;

      // Check how many images this label already has
      const existingImages = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(trainingSamples)
        .where(eq(trainingSamples.labelId, label.id));
      
      const currentCount = existingImages[0]?.count || 0;
      const imagesToFetch = Math.max(0, IMAGES_PER_LABEL - currentCount);

      if (imagesToFetch <= 0) {
        backgroundJobProgress.log.push(`[${i + 1}/${labelsNeedingImages.length}] ${label.name} - Already has ${currentCount} images, skipping`);
        continue;
      }

      // Build search query
      const labelParts = label.name.replace(" - Real", "").trim();
      const searchQuery = `${labelParts} authentic original`;

      backgroundJobProgress.log.push(`[${i + 1}/${labelsNeedingImages.length}] ${label.name}`);
      backgroundJobProgress.log.push(`  Searching for ${imagesToFetch} images...`);

      try {
        const imageResults = await serpApiClient.searchGoogleImages(searchQuery, imagesToFetch);

        if (imageResults.length === 0) {
          backgroundJobProgress.log.push(`  ⚠ No images found`);
        } else {
          let labelImagesAdded = 0;
          for (const img of imageResults) {
            const imageUrl = img.original || img.thumbnail;
            try {
              // Upload to Nyckel using search function method (externalId with label)
              let nyckelSampleId: string | null = null;
              try {
                nyckelSampleId = await nyckelClient.uploadTrainingSample(
                  imageUrl,
                  label.name,
                  `auto_${label.id}_${Date.now()}`
                );
              } catch (nyckelErr) {
                // Log but continue - still save locally
                console.error(`Nyckel upload failed: ${(nyckelErr as Error).message}`);
              }
              
              // Save locally with nyckelSampleId if available
              await db.insert(trainingSamples).values({
                labelId: label.id,
                imageUrl: imageUrl,
                nyckelSampleId: nyckelSampleId
              });
              imagesAdded++;
              labelImagesAdded++;
            } catch (insertError) {
              // Likely duplicate, skip
            }
          }
          backgroundJobProgress.log.push(`  ✓ Added ${labelImagesAdded} images (total: ${imagesAdded}) + uploaded to Nyckel`);
          backgroundJobProgress.imagesAdded = imagesAdded;
        }
      } catch (error) {
        const errorMsg = (error as Error).message;
        backgroundJobProgress.log.push(`  ✗ Error: ${errorMsg}`);
        errors++;
        backgroundJobProgress.errors = errors;

        // If rate limited, wait longer
        if (errorMsg.includes('429') || errorMsg.toLowerCase().includes('rate')) {
          backgroundJobProgress.log.push(`  ⏳ Rate limit - waiting 10 seconds...`);
          await delay(10000);
        }
      }

      // Rate limiting delay
      await delay(DELAY_MS);

      // Log progress periodically
      if ((i + 1) % 10 === 0) {
        console.log(`Progress: ${i + 1}/${labelsNeedingImages.length} labels, ${imagesAdded} images added, ${errors} errors`);
      }
    }

    backgroundJobProgress.phase = "Complete";
    backgroundJobProgress.completed = labelsNeedingImages.length;
    backgroundJobProgress.log.push("");
    backgroundJobProgress.log.push("=== AUTOMATION COMPLETE ===");
    backgroundJobProgress.log.push(`Labels processed: ${labelsNeedingImages.length}`);
    backgroundJobProgress.log.push(`Images added: ${imagesAdded}`);
    backgroundJobProgress.log.push(`Errors: ${errors}`);

    console.log("=== AUTOMATED IMAGE POPULATION COMPLETE ===");
    console.log(`Labels processed: ${labelsNeedingImages.length}`);
    console.log(`Images added: ${imagesAdded}`);
    console.log(`Errors: ${errors}`);

  } catch (error) {
    console.error("Background job error:", error);
    backgroundJobProgress!.log.push(`FATAL ERROR: ${(error as Error).message}`);
    backgroundJobProgress!.phase = "Error";
  } finally {
    isRunningBackgroundJob = false;
  }
}

// Backfill job state
let isRunningBackfillJob = false;
let backfillJobProgress: ImagePopulationProgress | null = null;

export function getBackfillJobStatus() {
  return {
    isRunning: isRunningBackfillJob,
    progress: backfillJobProgress
  };
}

// Backfill: Sync existing images to Nyckel (Search Function - uses externalId for labels)
export async function runNyckelBackfillJob(): Promise<void> {
  if (isRunningBackfillJob) {
    console.log("Backfill job already running, skipping...");
    return;
  }

  isRunningBackfillJob = true;
  const DELAY_MS = 200; // Short delay for Nyckel API

  backfillJobProgress = {
    phase: "Starting Nyckel backfill...",
    total: 0,
    completed: 0,
    currentItem: "",
    log: [],
    imagesAdded: 0,
    errors: 0
  };

  console.log("=== STARTING NYCKEL BACKFILL JOB ===");

  try {
    backfillJobProgress.log.push("=== NYCKEL SEARCH FUNCTION BACKFILL ===");
    backfillJobProgress.log.push("Note: Using uploadTrainingSample with embedded externalId labels");
    backfillJobProgress.log.push("(Search functions don't support label creation - labels are in externalId)");
    backfillJobProgress.log.push("");
    
    // Get all samples that don't have nyckelSampleId
    const samplesNeedingSync = await db
      .select({
        sampleId: trainingSamples.id,
        imageUrl: trainingSamples.imageUrl,
        labelId: trainingSamples.labelId,
        labelName: brandLabels.name,
      })
      .from(trainingSamples)
      .innerJoin(brandLabels, eq(trainingSamples.labelId, brandLabels.id))
      .where(isNull(trainingSamples.nyckelSampleId));
    
    backfillJobProgress.log.push(`Images needing Nyckel sync: ${samplesNeedingSync.length}`);
    backfillJobProgress.log.push(`Estimated time: ~${Math.round((samplesNeedingSync.length * DELAY_MS) / 60000)} minutes`);
    backfillJobProgress.log.push("");
    backfillJobProgress.total = samplesNeedingSync.length;
    backfillJobProgress.phase = "Uploading images to Nyckel...";
    
    let imagesSynced = 0;
    let imageErrors = 0;
    
    for (let i = 0; i < samplesNeedingSync.length; i++) {
      const sample = samplesNeedingSync[i];
      backfillJobProgress.currentItem = sample.labelName;
      backfillJobProgress.completed = i;
      
      try {
        // Use uploadTrainingSample which embeds label in externalId
        const nyckelSampleId = await nyckelClient.uploadTrainingSample(
          sample.imageUrl,
          sample.labelName,
          `backfill_${sample.sampleId}`
        );
        
        await db
          .update(trainingSamples)
          .set({ nyckelSampleId: nyckelSampleId })
          .where(eq(trainingSamples.id, sample.sampleId));
        
        imagesSynced++;
        backfillJobProgress.imagesAdded = imagesSynced;
        
        if (imagesSynced % 100 === 0) {
          backfillJobProgress.log.push(`  ✓ Synced ${imagesSynced} / ${samplesNeedingSync.length} images...`);
        }
      } catch (err) {
        imageErrors++;
        backfillJobProgress.errors = imageErrors;
        
        // Only log every 20th error to avoid spam
        if (imageErrors <= 3 || imageErrors % 20 === 0) {
          backfillJobProgress.log.push(`  ✗ Error uploading ${sample.labelName}: ${(err as Error).message.slice(0, 80)}`);
        }
      }
      
      // Small delay to avoid rate limiting
      await delay(DELAY_MS);
      
      // Progress logging every 500 images
      if ((i + 1) % 500 === 0) {
        console.log(`Backfill progress: ${i + 1}/${samplesNeedingSync.length} (${imagesSynced} synced, ${imageErrors} errors)`);
      }
    }
    
    backfillJobProgress.phase = "Complete";
    backfillJobProgress.completed = samplesNeedingSync.length;
    backfillJobProgress.log.push("");
    backfillJobProgress.log.push("=== BACKFILL COMPLETE ===");
    backfillJobProgress.log.push(`Images synced to Nyckel: ${imagesSynced}`);
    backfillJobProgress.log.push(`Errors: ${imageErrors}`);
    backfillJobProgress.log.push("");
    backfillJobProgress.log.push("The AI model should now recognize these products!");

    console.log("=== NYCKEL BACKFILL COMPLETE ===");
    console.log(`Images synced: ${imagesSynced}, Errors: ${imageErrors}`);

  } catch (error) {
    console.error("Backfill job error:", error);
    backfillJobProgress!.log.push(`FATAL ERROR: ${(error as Error).message}`);
    backfillJobProgress!.phase = "Error";
  } finally {
    isRunningBackfillJob = false;
  }
}
