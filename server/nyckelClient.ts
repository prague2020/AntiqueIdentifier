interface NyckelSearchResult {
  sampleId: string;
  distance: number;
  externalId?: string;
}

interface NyckelResponse {
  searchResults?: NyckelSearchResult[];
  error?: string;
}

interface NyckelLabel {
  id: string;
  name: string;
}

interface NyckelSample {
  id: string;
  externalId?: string;
  data?: string;
  annotation?: {
    labelId: string;
    labelName?: string;
  };
}

// Helper to extract label from externalId
export function extractLabel(result: NyckelSearchResult): string {
  if (result.externalId) {
    const match = result.externalId.match(/label=(.+)$/);
    if (match) return match[1];
  }
  return result.sampleId;
}

export type { NyckelSearchResult, NyckelResponse, NyckelLabel, NyckelSample };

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

  // Label (Class) Management Methods
  async getLabels(): Promise<NyckelLabel[]> {
    try {
      const accessToken = await this.getAccessToken();
      const labelsUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/labels`;
      
      const response = await fetch(labelsUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel get labels error: ${errorText}`);
        throw new Error(`Failed to get labels: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting Nyckel labels:', error);
      throw error;
    }
  }

  async createLabel(name: string): Promise<NyckelLabel> {
    try {
      const accessToken = await this.getAccessToken();
      const labelsUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/labels`;
      
      console.log(`Creating Nyckel label: ${name}`);

      const response = await fetch(labelsUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel create label error: ${errorText}`);
        throw new Error(`Failed to create label: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Created Nyckel label: ${name} with id: ${data.id}`);
      return data;
    } catch (error) {
      console.error('Error creating Nyckel label:', error);
      throw error;
    }
  }

  async deleteLabel(labelId: string): Promise<void> {
    try {
      const accessToken = await this.getAccessToken();
      const labelUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/labels/${labelId}`;
      
      console.log(`Deleting Nyckel label: ${labelId}`);

      const response = await fetch(labelUrl, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel delete label error: ${errorText}`);
        throw new Error(`Failed to delete label: ${response.status}`);
      }

      console.log(`Deleted Nyckel label: ${labelId}`);
    } catch (error) {
      console.error('Error deleting Nyckel label:', error);
      throw error;
    }
  }

  // Sample (Image) Management Methods
  async getSamples(labelId?: string, limit: number = 100): Promise<NyckelSample[]> {
    try {
      const accessToken = await this.getAccessToken();
      let samplesUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples?limit=${limit}`;
      
      if (labelId) {
        samplesUrl += `&annotationLabelId=${labelId}`;
      }
      
      const response = await fetch(samplesUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel get samples error: ${errorText}`);
        throw new Error(`Failed to get samples: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting Nyckel samples:', error);
      throw error;
    }
  }

  async addSampleWithAnnotation(imageData: string, labelId: string, externalId?: string): Promise<string> {
    try {
      const accessToken = await this.getAccessToken();
      const samplesUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples`;
      
      const body: any = {
        data: imageData,
        annotation: {
          labelId: labelId,
        },
      };

      if (externalId) {
        body.externalId = externalId;
      }

      console.log(`Adding sample to Nyckel with label: ${labelId}`);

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
        console.error(`Nyckel add sample error: ${errorText}`);
        throw new Error(`Failed to add sample: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Added sample with id: ${data.id}`);
      return data.id;
    } catch (error) {
      console.error('Error adding sample to Nyckel:', error);
      throw error;
    }
  }

  async deleteSample(sampleId: string): Promise<void> {
    try {
      const accessToken = await this.getAccessToken();
      const sampleUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples/${sampleId}`;
      
      console.log(`Deleting Nyckel sample: ${sampleId}`);

      const response = await fetch(sampleUrl, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel delete sample error: ${errorText}`);
        throw new Error(`Failed to delete sample: ${response.status}`);
      }

      console.log(`Deleted Nyckel sample: ${sampleId}`);
    } catch (error) {
      console.error('Error deleting Nyckel sample:', error);
      throw error;
    }
  }
}

export const nyckelClient = new NyckelClient();
