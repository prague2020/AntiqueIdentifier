import OpenAI from 'openai';

interface ItemAnalysis {
  itemName: string;
  description: string;
  history?: string;
  maker?: string;
  dateCreated?: string;
  culture?: string;
  category?: string;
  estimatedValueMin?: number;
  estimatedValueMax?: number;
  confidence: number;
}

export class OpenAIClient {
  private client: OpenAI;

  constructor() {
    // Use Replit AI Integrations for OpenAI
    this.client = new OpenAI({
      apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY!,
      baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL!,
    });
    
    console.log('OpenAI client initialized via Replit AI Integrations');
  }

  async analyzeAntiqueFromGoogleLens(
    googleLensResults: any,
    userImageDescription?: string
  ): Promise<ItemAnalysis> {
    try {
      const visualMatches = googleLensResults.visual_matches || [];
      const knowledgeGraph = googleLensResults.knowledge_graph || {};
      
      // Build a context from the visual matches
      const matchesContext = visualMatches.slice(0, 10).map((match: any, index: number) => {
        return `${index + 1}. ${match.title || 'Unknown'}${match.source ? ` (from ${match.source})` : ''}${match.price?.value ? ` - Price: ${match.price.value}` : ''}`;
      }).join('\n');

      const prompt = `You are an expert antique appraiser and art historian. Based on Google Lens visual search results, analyze this antique item and provide detailed information.

Visual Matches Found:
${matchesContext}

Knowledge Graph:
${knowledgeGraph.title ? `Title: ${knowledgeGraph.title}` : ''}
${knowledgeGraph.description ? `Description: ${knowledgeGraph.description}` : ''}
${knowledgeGraph.type ? `Type: ${knowledgeGraph.type}` : ''}

${userImageDescription ? `Additional context: ${userImageDescription}` : ''}

Please analyze this item and provide a JSON response with the following structure:
{
  "itemName": "Specific name including maker/brand and date range if identifiable (e.g., 'Bryant & May Circa 1900-1940 Safety Matches' or 'Franses & Co Circa 1908 Safety Match Box')",
  "description": "Focus ONLY on historically significant details, identifying features, materials, craftsmanship, or unique characteristics that matter to collectors. NO obvious descriptions like 'rectangular shape' or 'appears to be' speculation.",
  "history": "Historical context, significance, and background (2-3 paragraphs if possible)",
  "maker": "Artist, manufacturer, or maker name only (e.g., 'Bryant & May' or 'Franses & Co')",
  "dateCreated": "Approximate date or period of creation (e.g., '1900-1940' or 'Circa 1908')",
  "culture": "Cultural origin or provenance",
  "category": "Primary category (e.g., Painting, Sculpture, Furniture, Ceramics)",
  "estimatedValueMin": Minimum estimated value in USD (number only),
  "estimatedValueMax": Maximum estimated value in USD (number only),
  "confidence": Your confidence level in this analysis (0-100)
}

CRITICAL WRITING RULES:
- For itemName: Include maker/brand and date if identifiable. Be specific!
- For description: Write ONLY about what makes this item significant or valuable to collectors. Focus on craftsmanship, materials, condition, identifying marks, or unique features. NEVER describe obvious things like "rectangular shape" or "designed to hold X"
- NEVER use hedging language: "appears to be", "may include", "likely made from", "suggests it was used", "the item seems to be"
- State facts confidently or use null if unknown
- NO disclaimers about uncertainty, matching methods, or how you determined information
- Be concise and valuable - collectors don't care about obvious physical descriptions`;

      console.log('Sending Google Lens results to GPT-4 for analysis...');

      const completion = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are an expert antique appraiser and art historian. Provide detailed, accurate analysis in JSON format only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3,
      });

      const responseText = completion.choices[0].message.content;
      if (!responseText) {
        throw new Error('No response from GPT-4');
      }

      console.log('GPT-4 analysis complete');
      
      const analysis = JSON.parse(responseText) as ItemAnalysis;
      return analysis;
    } catch (error) {
      console.error('Error analyzing antique with GPT-4:', error);
      throw error;
    }
  }

  async generateItemSummary(itemData: any): Promise<string> {
    try {
      const prompt = `Create a concise, engaging 2-3 sentence summary of this antique item for display to users:\n\n${JSON.stringify(itemData, null, 2)}`;

      const completion = await this.client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are an antique expert writing concise, engaging descriptions for collectors.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 200,
      });

      return completion.choices[0].message.content || '';
    } catch (error) {
      console.error('Error generating summary with GPT-4:', error);
      throw error;
    }
  }
}

export const openaiClient = new OpenAIClient();
export type { ItemAnalysis };
