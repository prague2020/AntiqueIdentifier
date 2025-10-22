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
  "itemName": "REQUIRED - Create a specific name like 'Franses & Co, Large Antique Advertising Matchbox, Circa 1908-1930' or 'Bryant & May Safety Matches, Circa 1900-1940'. ALWAYS include maker/brand and date range.",
  "description": "Physical description and notable features. NO parenthetical notes like '(based on visual matches)' anywhere in any field.",
  "history": "Historical context, significance, and background (2-3 paragraphs if possible)",
  "maker": "Artist, manufacturer, or maker name only (e.g., 'Bryant & May' or 'Franses & Co')",
  "dateCreated": "Approximate date or period of creation (e.g., '1900-1940' or 'Circa 1908')",
  "culture": "Cultural origin or provenance",
  "category": "Primary category (e.g., Painting, Sculpture, Furniture, Ceramics)",
  "estimatedValueMin": Minimum estimated value in USD (number only),
  "estimatedValueMax": Maximum estimated value in USD (number only),
  "confidence": Your confidence level in this analysis (0-100)
}

ABSOLUTE REQUIREMENTS:
1. itemName is MANDATORY - Never leave it empty. Create a descriptive name with maker/brand and date.
2. NEVER EVER include parenthetical disclaimers like "(based on visual matches and branding on the item)" or "(based on visual matches)" ANYWHERE in ANY field
3. NEVER use hedging language: "appears to be", "may include", "likely made from", "suggests", "seems to be", "typical of"
4. State facts directly and confidently. If uncertain, use null instead of hedging.
5. Description should be valuable to collectors - focus on materials, craftsmanship, identifying marks, unique features.`;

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
