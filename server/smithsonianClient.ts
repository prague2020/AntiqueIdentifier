import memoize from 'memoizee';

const SMITHSONIAN_API_KEY = process.env.SMITHSONIAN_API_KEY;
const BASE_URL = 'https://api.si.edu/openaccess/api/v1.0';

// Smithsonian unit codes for Eastern/Asian art museums
const EASTERN_ART_UNITS = [
  'FSG', // Freer Gallery of Art and Arthur M. Sackler Gallery
];

export interface SmithsonianImage {
  media_id: string;
  type: string;
  content: string; // URL
  thumbnail: string;
  idsId: string;
}

export interface SmithsonianObject {
  id: string;
  title: string;
  unitCode: string;
  descriptiveNonRepeating?: {
    title?: { content: string }[];
    unit_code?: string;
    record_ID?: string;
    online_media?: {
      media?: SmithsonianImage[];
    };
  };
  freetext?: {
    date?: { content: string }[];
    place?: { content: string }[];
    physicalDescription?: { content: string }[];
    objectType?: { content: string }[];
    culture?: { content: string }[];
    name?: { content: string }[];
  };
  content?: {
    descriptiveNonRepeating?: {
      online_media?: {
        media?: SmithsonianImage[];
      };
    };
    freetext?: {
      date?: { content: string }[];
      place?: { content: string }[];
      physicalDescription?: { content: string }[];
      objectType?: { content: string }[];
      culture?: { content: string }[];
      name?: { content: string }[];
      dataSource?: { content: string }[];
    };
  };
  indexedStructured?: {
    date?: string[];
    object_type?: string[];
    culture?: string[];
    name?: string[];
  };
}

export interface SmithsonianSearchResponse {
  status: number;
  responseCode: number;
  response: {
    rows: SmithsonianObject[];
    rowCount: number;
    start: number;
  };
}

export interface ProcessedSmithsonianItem {
  itemName: string;
  category: string;
  subcategory?: string;
  description?: string;
  maker?: string;
  dateCreated?: string;
  culture?: string;
  materials?: string;
  dimensions?: string;
  museumSource: string;
  images: string[];
  sourceUrl?: string;
  recordId: string;
}

/**
 * Search Smithsonian Open Access API for Eastern art objects
 */
export async function searchSmithsonianEasternArt(
  options: {
    start?: number;
    rows?: number;
    query?: string;
  } = {}
): Promise<SmithsonianSearchResponse> {
  const { start = 0, rows = 100, query = '' } = options;

  // Build search query for Eastern art
  const unitFilter = EASTERN_ART_UNITS.map(code => `unit_code:"${code}"`).join(' OR ');
  const searchQuery = query 
    ? `(${query}) AND (${unitFilter}) AND online_media_type:Images`
    : `(${unitFilter}) AND online_media_type:Images`;

  const params = new URLSearchParams({
    api_key: SMITHSONIAN_API_KEY || '',
    q: searchQuery,
    start: start.toString(),
    rows: rows.toString(),
  });

  const url = `${BASE_URL}/search?${params}`;
  console.log(`Fetching Smithsonian data: ${url}`);

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Smithsonian API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json() as SmithsonianSearchResponse;
  return data;
}

/**
 * Get a specific object by ID
 */
export async function getSmithsonianObject(id: string): Promise<SmithsonianObject> {
  const params = new URLSearchParams({
    api_key: SMITHSONIAN_API_KEY || '',
  });

  const url = `${BASE_URL}/content/${id}?${params}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Smithsonian API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.response;
}

/**
 * Process raw Smithsonian object into our database format
 */
export function processSmithsonianObject(obj: SmithsonianObject): ProcessedSmithsonianItem | null {
  try {
    // Extract title
    const title = obj.content?.descriptiveNonRepeating?.title?.[0]?.content 
      || obj.descriptiveNonRepeating?.title?.[0]?.content
      || obj.title 
      || 'Untitled';

    // Extract images
    const mediaArray = obj.content?.descriptiveNonRepeating?.online_media?.media 
      || obj.descriptiveNonRepeating?.online_media?.media 
      || [];
    
    const images = mediaArray
      .filter(m => m.type === 'Images' && m.content)
      .map(m => m.content)
      .filter(Boolean) as string[];

    if (images.length === 0) {
      console.log(`Skipping ${title} - no images available`);
      return null;
    }

    // Extract freetext fields
    const freetext = obj.content?.freetext || obj.freetext || {};

    // Extract object type for category/subcategory
    const objectTypes = freetext.objectType?.map(o => o.content) || [];
    const category = objectTypes[0] || 'Eastern Art';
    const subcategory = objectTypes[1] || undefined;

    // Extract physical description
    const physicalDescriptions = freetext.physicalDescription?.map(p => p.content) || [];
    const description = physicalDescriptions.join('; ') || undefined;

    // Extract maker/artist
    const names = freetext.name?.map(n => n.content) || [];
    const maker = names.length > 0 ? names.join(', ') : undefined;

    // Extract date
    const dates = freetext.date?.map(d => d.content) || [];
    const dateCreated = dates.length > 0 ? dates.join('; ') : undefined;

    // Extract culture
    const cultures = freetext.culture?.map(c => c.content) || [];
    const culture = cultures.length > 0 ? cultures.join('; ') : undefined;

    // Extract place/origin
    const places = freetext.place?.map(p => p.content) || [];
    const origin = places.length > 0 ? places.join('; ') : undefined;

    // Museum source
    const museumSource = obj.unitCode === 'FSG' 
      ? 'Freer Gallery of Art and Arthur M. Sackler Gallery'
      : 'Smithsonian Institution';

    // Source URL
    const recordId = obj.content?.descriptiveNonRepeating?.record_ID || obj.id;
    const sourceUrl = `https://collections.si.edu/search/detail/${recordId}`;

    return {
      itemName: title,
      category,
      subcategory,
      description,
      maker,
      dateCreated,
      culture: culture || origin,
      materials: undefined, // Smithsonian doesn't always have separate materials field
      dimensions: undefined, // Would need to parse from physical description
      museumSource,
      images,
      sourceUrl,
      recordId,
    };
  } catch (error) {
    console.error('Error processing Smithsonian object:', error);
    return null;
  }
}

/**
 * Fetch all Eastern art objects with pagination
 */
export async function* fetchAllEasternArt(
  options: {
    maxItems?: number;
    batchSize?: number;
  } = {}
): AsyncGenerator<ProcessedSmithsonianItem[], void, unknown> {
  const { maxItems = 1000, batchSize = 100 } = options;
  
  let start = 0;
  let totalFetched = 0;
  let hasMore = true;

  while (hasMore && totalFetched < maxItems) {
    const rowsToFetch = Math.min(batchSize, maxItems - totalFetched);
    
    const response = await searchSmithsonianEasternArt({
      start,
      rows: rowsToFetch,
    });

    if (!response.response || !response.response.rows) {
      break;
    }

    const items = response.response.rows
      .map(processSmithsonianObject)
      .filter((item): item is ProcessedSmithsonianItem => item !== null);

    if (items.length > 0) {
      yield items;
      totalFetched += items.length;
    }

    const rowCount = response.response.rowCount;
    start += rowsToFetch;
    hasMore = start < rowCount && items.length > 0;

    console.log(`Fetched ${totalFetched} items (${start}/${rowCount} total in API)`);
  }
}
