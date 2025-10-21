import { nyckelClient } from './nyckelClient';
import { db } from './db';
import { antiques, type InsertAntique } from '@shared/schema';
import { fetchAllEasternArt, type ProcessedSmithsonianItem } from './smithsonianClient';

export interface ImportProgress {
  total: number;
  processed: number;
  successful: number;
  failed: number;
  errors: string[];
  currentItem?: string;
  isComplete: boolean;
}

export interface ImportResult {
  smithsonianId: string;
  itemName: string;
  success: boolean;
  error?: string;
  nyckelSampleId?: string;
  databaseId?: number;
}

export class ImportService {
  private progress: ImportProgress = {
    total: 0,
    processed: 0,
    successful: 0,
    failed: 0,
    errors: [],
    isComplete: false,
  };

  private isRunning = false;

  getProgress(): ImportProgress {
    return { ...this.progress };
  }

  isImportRunning(): boolean {
    return this.isRunning;
  }

  private resetProgress() {
    this.progress = {
      total: 0,
      processed: 0,
      successful: 0,
      failed: 0,
      errors: [],
      isComplete: false,
    };
  }

  async importSmithsonianData(options: {
    maxItems?: number;
    batchSize?: number;
  } = {}): Promise<void> {
    if (this.isRunning) {
      throw new Error('Import is already running');
    }

    this.isRunning = true;
    this.resetProgress();

    const { maxItems = 100, batchSize = 20 } = options;
    this.progress.total = maxItems;

    console.log(`Starting Smithsonian import: maxItems=${maxItems}, batchSize=${batchSize}`);

    try {
      for await (const items of fetchAllEasternArt({ maxItems, batchSize })) {
        console.log(`Processing batch of ${items.length} items`);

        // Process items sequentially to avoid overwhelming Nyckel API
        for (const item of items) {
          if (this.progress.processed >= maxItems) {
            break;
          }

          this.progress.currentItem = item.itemName;
          const result = await this.importSingleItem(item);

          this.progress.processed++;

          if (result.success) {
            this.progress.successful++;
          } else {
            this.progress.failed++;
            if (result.error) {
              this.progress.errors.push(`${item.itemName}: ${result.error}`);
            }
          }

          console.log(`Progress: ${this.progress.processed}/${this.progress.total} (${this.progress.successful} successful, ${this.progress.failed} failed)`);
        }

        if (this.progress.processed >= maxItems) {
          break;
        }
      }

      this.progress.isComplete = true;
      console.log(`Import complete: ${this.progress.successful} successful, ${this.progress.failed} failed`);
    } catch (error) {
      console.error('Import error:', error);
      this.progress.errors.push(`Fatal error: ${error instanceof Error ? error.message : String(error)}`);
      this.progress.isComplete = true;
      throw error;
    } finally {
      this.isRunning = false;
    }
  }

  private async importSingleItem(item: ProcessedSmithsonianItem): Promise<ImportResult> {
    const result: ImportResult = {
      smithsonianId: item.recordId,
      itemName: item.itemName,
      success: false,
    };

    try {
      // Use first image for Nyckel training
      const primaryImage = item.images[0];
      
      if (!primaryImage) {
        result.error = 'No image available';
        return result;
      }

      // Upload to Nyckel with item name as label
      try {
        const nyckelSampleId = await nyckelClient.uploadTrainingSample(
          primaryImage,
          item.itemName,
          `smithsonian_${item.recordId}`
        );
        result.nyckelSampleId = nyckelSampleId;
        console.log(`Uploaded to Nyckel: ${item.itemName} (${nyckelSampleId})`);
      } catch (nyckelError) {
        console.error(`Nyckel upload failed for ${item.itemName}:`, nyckelError);
        result.error = `Nyckel upload failed: ${nyckelError instanceof Error ? nyckelError.message : String(nyckelError)}`;
        // Continue to database insert even if Nyckel fails
      }

      // Insert into database
      const antiqueData: InsertAntique = {
        itemName: item.itemName,
        category: item.category,
        subcategory: item.subcategory || null,
        descr: item.description || null,
        history: null,
        maker: item.maker || null,
        dateCreated: item.dateCreated || null,
        culture: item.culture || null,
        materials: item.materials || null,
        dimensions: item.dimensions || null,
        museumSource: item.museumSource,
        images: item.images,
        sourceurl: item.sourceUrl || null,
        imgsrc: primaryImage,
        sku: item.recordId,
        cyear: item.dateCreated || null,
        country: null,
        cyear2: null,
        smallimg: item.images[1] || null,
        used: false,
        funcid: null,
      };

      const [inserted] = await db.insert(antiques).values(antiqueData).returning();
      result.databaseId = inserted.id;
      result.success = true;

      console.log(`Inserted into database: ${item.itemName} (ID: ${inserted.id})`);
    } catch (error) {
      console.error(`Error importing ${item.itemName}:`, error);
      result.error = error instanceof Error ? error.message : String(error);
    }

    return result;
  }
}

export const importService = new ImportService();
