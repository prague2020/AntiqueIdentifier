import { nyckelClient } from './nyckelClient';
import { db } from './db';
import { antiques, type InsertAntique } from '@shared/schema';
import { fetchAllEasternArt, type ProcessedSmithsonianItem } from './smithsonianClient';
import { eq } from 'drizzle-orm';

export interface ImportProgress {
  total: number;
  processed: number;
  successful: number;
  failed: number;
  duplicates: number;
  errors: string[];
  currentItem?: string;
  isComplete: boolean;
}

export interface ImportResult {
  smithsonianId: string;
  itemName: string;
  success: boolean;
  isDuplicate?: boolean;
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
    duplicates: 0,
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
      duplicates: 0,
      errors: [],
      isComplete: false,
    };
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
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
    console.log('Goal: Import NEW items only, skipping duplicates');

    try {
      // Keep fetching until we have enough NEW items
      // Set a reasonable limit to avoid infinite loops (fetch up to 10x the target to find new items)
      const maxFetchAttempts = maxItems * 10;
      let itemsFetched = 0;

      for await (const items of fetchAllEasternArt({ maxItems: maxFetchAttempts, batchSize })) {
        console.log(`Processing batch of ${items.length} items`);

        // Process items sequentially to avoid overwhelming Nyckel API
        for (const item of items) {
          itemsFetched++;
          
          // Stop if we've successfully imported enough NEW items
          if (this.progress.successful >= maxItems) {
            console.log(`Reached target of ${maxItems} new items imported`);
            break;
          }

          // Safety check: stop if we've processed way too many items
          if (itemsFetched >= maxFetchAttempts) {
            console.log(`Reached safety limit of ${maxFetchAttempts} items fetched`);
            break;
          }

          this.progress.currentItem = item.itemName;
          const result = await this.importSingleItem(item);

          this.progress.processed++;

          if (result.isDuplicate) {
            this.progress.duplicates++;
            console.log(`Skipped duplicate: ${item.itemName}`);
          } else if (result.success) {
            this.progress.successful++;
            console.log(`Imported new item ${this.progress.successful}/${maxItems}: ${item.itemName}`);
            
            // Add delay after successful import to avoid rate limiting
            await this.sleep(500);
          } else {
            this.progress.failed++;
            if (result.error) {
              this.progress.errors.push(`${item.itemName}: ${result.error}`);
            }
          }

          console.log(`Progress: ${this.progress.successful} new, ${this.progress.duplicates} duplicates, ${this.progress.failed} failed (${this.progress.processed} total processed)`);
        }

        if (this.progress.successful >= maxItems || itemsFetched >= maxFetchAttempts) {
          break;
        }
      }

      this.progress.isComplete = true;
      console.log(`Import complete: ${this.progress.successful} new items imported, ${this.progress.duplicates} duplicates skipped, ${this.progress.failed} failed`);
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
      isDuplicate: false,
    };

    try {
      // Check if this item already exists in the database by SKU (recordId)
      const existing = await db
        .select()
        .from(antiques)
        .where(eq(antiques.sku, item.recordId))
        .limit(1);

      if (existing.length > 0) {
        result.isDuplicate = true;
        result.success = false;
        return result;
      }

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
