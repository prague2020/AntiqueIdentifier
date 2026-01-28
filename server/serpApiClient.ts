interface GoogleLensVisualMatch {
  position: number;
  title: string;
  link: string;
  source?: string;
  thumbnail?: string;
  price?: {
    value: string;
    extracted_value: number;
    currency: string;
  };
}

interface GoogleLensResult {
  visual_matches?: GoogleLensVisualMatch[];
  text_results?: Array<{
    text: string;
  }>;
  knowledge_graph?: {
    title?: string;
    description?: string;
    type?: string;
  };
}

export type { GoogleLensVisualMatch, GoogleLensResult };

export interface GoogleImageResult {
  position: number;
  thumbnail: string;
  source: string;
  title: string;
  link: string;
  original: string;
  original_width: number;
  original_height: number;
}

export interface GoogleImagesSearchResult {
  images_results?: GoogleImageResult[];
  search_metadata?: {
    status: string;
    total_time_taken: number;
  };
}

export class SerpApiClient {
  private apiKey: string;
  private baseUrl = 'https://serpapi.com/search';

  constructor() {
    this.apiKey = process.env.SERPAPI_KEY!;
    
    if (!this.apiKey) {
      throw new Error('SERPAPI_KEY environment variable is required');
    }
    
    console.log('SerpApi client initialized');
  }

  async searchGoogleImages(query: string, numResults: number = 5): Promise<GoogleImageResult[]> {
    try {
      console.log(`Searching Google Images for: "${query}"`);
      
      const params = new URLSearchParams({
        engine: 'google_images',
        q: query,
        api_key: this.apiKey,
        num: Math.min(numResults, 20).toString(),
        safe: 'active',
      });

      const response = await fetch(`${this.baseUrl}?${params.toString()}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`SerpApi Google Images error: ${errorText}`);
        throw new Error(`SerpApi request failed: ${response.status}`);
      }

      const data = await response.json() as GoogleImagesSearchResult;
      const results = data.images_results || [];
      console.log(`Google Images found ${results.length} results for "${query}"`);
      
      return results.slice(0, numResults);
    } catch (error) {
      console.error('Error searching Google Images:', error);
      throw error;
    }
  }

  async searchImage(imageUrl: string): Promise<GoogleLensResult> {
    try {
      console.log(`Calling Google Lens via SerpApi for image: ${imageUrl.substring(0, 100)}...`);
      
      const params = new URLSearchParams({
        engine: 'google_lens',
        url: imageUrl,
        api_key: this.apiKey,
      });

      const response = await fetch(`${this.baseUrl}?${params.toString()}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`SerpApi error response: ${errorText}`);
        throw new Error(`SerpApi request failed: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Google Lens found ${data.visual_matches?.length || 0} visual matches`);
      
      return data as GoogleLensResult;
    } catch (error) {
      console.error('Error calling Google Lens via SerpApi:', error);
      throw error;
    }
  }

  async searchImageBuffer(imageBuffer: Buffer, mimeType: string = 'image/jpeg'): Promise<GoogleLensResult> {
    try {
      // Convert buffer to base64 data URI
      const base64Image = imageBuffer.toString('base64');
      const dataUri = `data:${mimeType};base64,${base64Image}`;
      
      console.log('Converting buffer to data URI for Google Lens search');
      
      // Note: SerpApi requires publicly accessible URLs, so we'll need to upload the image
      // or use a different approach. For now, we'll return an error with instructions.
      throw new Error('Google Lens via SerpApi requires a publicly accessible image URL. Upload the image first or use the image URL from Nyckel.');
    } catch (error) {
      console.error('Error in searchImageBuffer:', error);
      throw error;
    }
  }
}

export const serpApiClient = new SerpApiClient();
