import { nyckelClient } from './nyckelClient';
import { serpApiClient } from './serpApiClient';
import { openaiClient, ItemAnalysis } from './openaiClient';
import type { NyckelResponse } from './nyckelClient';
import type { GoogleLensResult } from './serpApiClient';

interface EnhancedSearchResult {
  source: 'nyckel' | 'google_lens' | 'both';
  nyckelResults?: NyckelResponse;
  googleLensResults?: GoogleLensResult;
  gptAnalysis?: ItemAnalysis;
  confidence: number;
  usedFallback: boolean;
}

interface SearchOptions {
  skipNyckel?: boolean; // For testing purposes
  confidenceThreshold?: number; // Default 0.7 (70%)
}

export class EnhancedSearchService {
  private readonly DEFAULT_CONFIDENCE_THRESHOLD = 0.7;

  async searchAntique(
    imageBuffer: Buffer,
    mimeType: string,
    options: SearchOptions = {}
  ): Promise<EnhancedSearchResult> {
    const {
      skipNyckel = false,
      confidenceThreshold = this.DEFAULT_CONFIDENCE_THRESHOLD
    } = options;

    const result: EnhancedSearchResult = {
      source: 'nyckel',
      confidence: 0,
      usedFallback: false,
    };

    try {
      // Step 1: Try Nyckel first (unless testing mode)
      if (!skipNyckel) {
        console.log('Step 1: Searching with Nyckel...');
        result.nyckelResults = await nyckelClient.searchImage(imageBuffer, mimeType);
        
        // Calculate confidence from Nyckel results
        if (result.nyckelResults.searchResults && result.nyckelResults.searchResults.length > 0) {
          const topResult = result.nyckelResults.searchResults[0];
          // Distance is 0-1 where 0 is perfect match, so confidence = 1 - distance
          result.confidence = topResult.distance !== undefined ? 1 - topResult.distance : 0;
          console.log(`Nyckel confidence: ${(result.confidence * 100).toFixed(1)}%`);
        }
      } else {
        console.log('Testing mode: Skipping Nyckel search');
        result.confidence = 0; // Force fallback
      }

      // Step 2: Use Google Lens if confidence is low OR testing mode
      const shouldUseLens = skipNyckel || result.confidence < confidenceThreshold;
      
      if (shouldUseLens) {
        console.log(`Step 2: Confidence ${(result.confidence * 100).toFixed(1)}% < ${(confidenceThreshold * 100)}% threshold, using Google Lens fallback...`);
        result.usedFallback = true;
        
        // First, we need to get a publicly accessible URL for the image
        // We'll upload to Nyckel to get a URL, then use that for Google Lens
        let imageUrl: string;
        
        try {
          // Upload to Nyckel to get a public URL
          const tempSampleId = await nyckelClient.uploadTrainingSample(
            `data:${mimeType};base64,${imageBuffer.toString('base64')}`,
            'temp_search_sample',
            `temp_${Date.now()}`
          );
          
          // Get the sample to retrieve its URL
          const sampleData = await nyckelClient.getSample(tempSampleId);
          imageUrl = sampleData.data;
          
          console.log(`Using Nyckel-uploaded image URL for Google Lens: ${imageUrl.substring(0, 100)}...`);
        } catch (uploadError) {
          console.error('Failed to upload image for Google Lens:', uploadError);
          throw new Error('Could not prepare image for Google Lens search');
        }

        // Call Google Lens
        result.googleLensResults = await serpApiClient.searchImage(imageUrl);
        result.source = skipNyckel ? 'google_lens' : 'both';

        // Step 3: Analyze Google Lens results with GPT-4
        if (result.googleLensResults.visual_matches && result.googleLensResults.visual_matches.length > 0) {
          console.log('Step 3: Analyzing Google Lens results with GPT-4...');
          result.gptAnalysis = await openaiClient.analyzeAntiqueFromGoogleLens(
            result.googleLensResults
          );
          
          // Use GPT's confidence if available
          if (result.gptAnalysis.confidence) {
            result.confidence = result.gptAnalysis.confidence / 100;
          }
          
          console.log(`GPT-4 analysis complete. Confidence: ${result.gptAnalysis.confidence}%`);
        }
      }

      return result;
    } catch (error) {
      console.error('Error in enhanced search:', error);
      throw error;
    }
  }
}

export const enhancedSearchService = new EnhancedSearchService();
export type { EnhancedSearchResult, SearchOptions };
