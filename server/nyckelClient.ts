interface NyckelSearchResult {
  sampleId: string;
  distance: number;
  externalId?: string;
}

interface NyckelResponse {
  searchResults?: NyckelSearchResult[];
  error?: string;
}

// Helper to extract label from externalId
export function extractLabel(result: NyckelSearchResult): string {
  if (result.externalId) {
    const match = result.externalId.match(/label=(.+)$/);
    if (match) return match[1];
  }
  return result.sampleId;
}

export type { NyckelSearchResult, NyckelResponse };

export class NyckelClient {
  private clientId: string;
  private secret: string;
  private functionId: string;
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    this.clientId = process.env.NYCKEL_CLIENT_ID!;
    this.secret = process.env.NYCKEL_SECRET!;
    this.functionId = process.env.NYCKEL_FUNCTION_ID!;

    if (!this.clientId || !this.secret || !this.functionId) {
      throw new Error("Missing Nyckel API credentials");
    }
    
    console.log(`Nyckel client initialized with function ID: ${this.functionId}`);
  }

  private async getAccessToken(): Promise<string> {
    // Return cached token if still valid
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    // Request new OAuth token
    const response = await fetch('https://www.nyckel.com/connect/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: this.clientId,
        client_secret: this.secret,
      }).toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get Nyckel access token: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    this.accessToken = data.access_token;
    // Set expiry to 50 minutes (tokens last 1 hour)
    this.tokenExpiry = Date.now() + (50 * 60 * 1000);
    
    console.log('Nyckel access token obtained successfully');
    return this.accessToken!;
  }

  async getSample(sampleId: string): Promise<any> {
    try {
      const accessToken = await this.getAccessToken();
      const sampleUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples/${sampleId}`;
      
      console.log(`Fetching Nyckel sample: ${sampleUrl}`);
      
      const response = await fetch(sampleUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel sample fetch error: ${errorText}`);
        throw new Error(`Failed to fetch sample: ${response.status}`);
      }

      const sampleData = await response.json();
      console.log(`Nyckel sample data:`, JSON.stringify(sampleData, null, 2));
      return sampleData;
    } catch (error) {
      console.error('Error fetching Nyckel sample:', error);
      throw error;
    }
  }

  async searchImage(imageBuffer: Buffer, mimeType: string = 'image/jpeg'): Promise<NyckelResponse> {
    try {
      const base64Image = imageBuffer.toString('base64');
      const dataUri = `data:${mimeType};base64,${base64Image}`;
      const accessToken = await this.getAccessToken();
      const searchUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/invoke`;
      
      console.log(`Calling Nyckel invoke/search API: ${searchUrl}`);

      const response = await fetch(searchUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: dataUri,
        }),
      });

      console.log(`Nyckel API response status: ${response.status}`);
      console.log(`Nyckel API response URL: ${response.url}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel API error response: ${errorText}`);
        throw new Error(`Nyckel API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Nyckel search results:`, JSON.stringify(data, null, 2));
      
      // Transform response to include searchResults array
      return {
        searchResults: Array.isArray(data) ? data : [data]
      };
    } catch (error) {
      console.error('Nyckel API error:', error);
      throw error;
    }
  }

  async uploadTrainingSample(imageUrl: string, label: string, externalId?: string): Promise<string> {
    try {
      const accessToken = await this.getAccessToken();
      const samplesUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples`;
      
      // For search functions, use externalId to store the label
      // Don't send annotation field for search functions
      const body: any = {
        data: imageUrl,
      };

      // Construct externalId with label embedded
      const finalExternalId = externalId ? `${externalId}_label=${label}` : `label=${label}`;
      body.externalId = finalExternalId;

      console.log(`Uploading sample to Nyckel with externalId: ${finalExternalId}`);

      const response = await fetch(samplesUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel upload error: ${errorText}`);
        throw new Error(`Failed to upload sample: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.id || data.sampleId;
    } catch (error) {
      console.error('Error uploading to Nyckel:', error);
      throw error;
    }
  }
}

export const nyckelClient = new NyckelClient();
