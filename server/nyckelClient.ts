interface NyckelSearchResult {
  labelName: string;
  confidence: number;
}

interface NyckelResponse {
  searchResults?: NyckelSearchResult[];
  error?: string;
}

export class NyckelClient {
  private clientId: string;
  private secret: string;
  private functionId: string;

  constructor() {
    this.clientId = process.env.NYCKEL_CLIENT_ID!;
    this.secret = process.env.NYCKEL_SECRET!;
    const rawFunctionId = process.env.NYCKEL_FUNCTION_ID!;
    
    // Add "function_" prefix if not already present
    this.functionId = rawFunctionId.startsWith('function_') 
      ? rawFunctionId 
      : `function_${rawFunctionId}`;

    if (!this.clientId || !this.secret || !this.functionId) {
      throw new Error("Missing Nyckel API credentials");
    }
    
    console.log(`Nyckel client initialized with function ID: ${this.functionId}`);
  }

  async searchImage(imageBuffer: Buffer): Promise<NyckelResponse> {
    try {
      const base64Image = imageBuffer.toString('base64');
      const authToken = Buffer.from(`${this.clientId}:${this.secret}`).toString('base64');

      const response = await fetch(
        `https://www.nyckel.com/v1/functions/${this.functionId}/search`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${authToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data: base64Image,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Nyckel API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Nyckel API error:', error);
      throw error;
    }
  }
}

export const nyckelClient = new NyckelClient();
