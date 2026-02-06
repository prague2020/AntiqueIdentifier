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

interface NyckelClassificationResult {
  labelName: string;
  labelId: string;
  confidence: number;
}

interface NyckelFunction {
  id: string;
  name: string;
  input: string;
  output: string;
}

export function extractLabel(result: NyckelSearchResult): string {
  if (result.externalId) {
    const match = result.externalId.match(/label=(.+)$/);
    if (match) return match[1];
  }
  return result.sampleId;
}

export type { NyckelSearchResult, NyckelResponse, NyckelLabel, NyckelSample, NyckelClassificationResult, NyckelFunction };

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
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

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
    this.tokenExpiry = Date.now() + (50 * 60 * 1000);
    
    console.log('Nyckel access token obtained successfully');
    return this.accessToken!;
  }

  async createFunction(name: string, inputType: string = 'Image', outputType: string = 'Classification'): Promise<NyckelFunction> {
    try {
      const accessToken = await this.getAccessToken();
      const url = 'https://www.nyckel.com/v1/functions';
      
      console.log(`Creating Nyckel function: ${name} (${inputType} -> ${outputType})`);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, input: inputType, output: outputType }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Nyckel create function error: ${errorText}`);
        throw new Error(`Failed to create function: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Created Nyckel function: ${name} with id: ${data.id}`);
      return data;
    } catch (error) {
      console.error('Error creating Nyckel function:', error);
      throw error;
    }
  }

  async listFunctions(): Promise<NyckelFunction[]> {
    try {
      const accessToken = await this.getAccessToken();
      const url = 'https://www.nyckel.com/v1/functions';
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to list functions: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error listing Nyckel functions:', error);
      throw error;
    }
  }

  async deleteFunction(functionId: string): Promise<void> {
    try {
      const accessToken = await this.getAccessToken();
      const url = `https://www.nyckel.com/v1/functions/${functionId}`;
      
      const response = await fetch(url, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to delete function: ${response.status} - ${errorText}`);
      }

      console.log(`Deleted Nyckel function: ${functionId}`);
    } catch (error) {
      console.error('Error deleting Nyckel function:', error);
      throw error;
    }
  }

  async classifyImage(imageBuffer: Buffer, functionId: string, mimeType: string = 'image/jpeg'): Promise<NyckelClassificationResult> {
    try {
      const base64Image = imageBuffer.toString('base64');
      const dataUri = `data:${mimeType};base64,${base64Image}`;
      const accessToken = await this.getAccessToken();
      const invokeUrl = `https://www.nyckel.com/v1/functions/${functionId}/invoke`;
      
      console.log(`Classifying image with function: ${functionId}`);

      const response = await fetch(invokeUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: dataUri }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Nyckel classify error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Classification result:`, JSON.stringify(data, null, 2));
      return data;
    } catch (error) {
      console.error('Error classifying with Nyckel:', error);
      throw error;
    }
  }

  async classifyImageUrl(imageUrl: string, functionId: string): Promise<NyckelClassificationResult> {
    try {
      const accessToken = await this.getAccessToken();
      const invokeUrl = `https://www.nyckel.com/v1/functions/${functionId}/invoke`;
      
      console.log(`Classifying image URL with function: ${functionId}`);

      const response = await fetch(invokeUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: imageUrl }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Nyckel classify error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Classification result:`, JSON.stringify(data, null, 2));
      return data;
    } catch (error) {
      console.error('Error classifying URL with Nyckel:', error);
      throw error;
    }
  }

  async createLabelForFunction(functionId: string, name: string): Promise<NyckelLabel> {
    try {
      const accessToken = await this.getAccessToken();
      const labelsUrl = `https://www.nyckel.com/v1/functions/${functionId}/labels`;
      
      console.log(`Creating label "${name}" in function ${functionId}`);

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
        throw new Error(`Failed to create label: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Created label: ${name} with id: ${data.id} in function ${functionId}`);
      return data;
    } catch (error) {
      console.error('Error creating label in function:', error);
      throw error;
    }
  }

  async getLabelsForFunction(functionId: string): Promise<NyckelLabel[]> {
    try {
      const accessToken = await this.getAccessToken();
      const labelsUrl = `https://www.nyckel.com/v1/functions/${functionId}/labels`;
      
      const response = await fetch(labelsUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get labels: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting labels for function:', error);
      throw error;
    }
  }

  async addSampleToFunction(functionId: string, imageData: string, labelId: string, externalId?: string): Promise<string> {
    try {
      const accessToken = await this.getAccessToken();
      const samplesUrl = `https://www.nyckel.com/v1/functions/${functionId}/samples`;
      
      const body: any = {
        data: imageData,
        annotation: {
          labelId: labelId,
        },
      };

      if (externalId) {
        body.externalId = externalId;
      }

      console.log(`Adding sample to function ${functionId} with label: ${labelId}`);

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
        throw new Error(`Failed to add sample: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`Added sample with id: ${data.id}`);
      return data.id;
    } catch (error) {
      console.error('Error adding sample to function:', error);
      throw error;
    }
  }

  async getSample(sampleId: string): Promise<any> {
    try {
      const accessToken = await this.getAccessToken();
      const sampleUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/samples/${sampleId}`;
      
      const response = await fetch(sampleUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch sample: ${response.status}`);
      }

      return await response.json();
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

      const response = await fetch(searchUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: dataUri }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Nyckel API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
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
      
      const body: any = {
        data: imageUrl,
      };

      const finalExternalId = externalId ? `${externalId}_label=${label}` : `label=${label}`;
      body.externalId = finalExternalId;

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
        throw new Error(`Failed to upload sample: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data.id || data.sampleId;
    } catch (error) {
      console.error('Error uploading to Nyckel:', error);
      throw error;
    }
  }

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
        throw new Error(`Failed to get labels: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting Nyckel labels:', error);
      throw error;
    }
  }

  async createLabel(name: string): Promise<NyckelLabel> {
    try {
      const accessToken = await this.getAccessToken();
      const labelsUrl = `https://www.nyckel.com/v1/functions/${this.functionId}/labels`;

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

      const response = await fetch(labelUrl, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to delete label: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting Nyckel label:', error);
      throw error;
    }
  }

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
        throw new Error(`Failed to get samples: ${response.status}`);
      }

      return await response.json();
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
        annotation: { labelId },
      };

      if (externalId) {
        body.externalId = externalId;
      }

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
        throw new Error(`Failed to add sample: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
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

      const response = await fetch(sampleUrl, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to delete sample: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting Nyckel sample:', error);
      throw error;
    }
  }
}

export const nyckelClient = new NyckelClient();
