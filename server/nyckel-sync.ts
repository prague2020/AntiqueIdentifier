import { db } from './db';
import { brandCategories, brandLabels, trainingSamples } from '@shared/schema';
import { eq, and, isNull, isNotNull } from 'drizzle-orm';
import { nyckelClient } from './nyckelClient';

export interface SyncProgress {
  phase: string;
  currentBrand: string;
  completed: number;
  total: number;
  log: string[];
  errors: number;
}

let currentSyncProgress: SyncProgress | null = null;
let isSyncing = false;

export function getSyncProgress(): SyncProgress | null {
  return currentSyncProgress;
}

export function isSyncRunning(): boolean {
  return isSyncing;
}

async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function syncBrandToNyckel(
  brandId: number,
  onProgress?: (progress: SyncProgress) => void
): Promise<{ success: boolean; functionId: string | null; labelsCreated: number; error?: string }> {
  const progress: SyncProgress = {
    phase: 'Starting',
    currentBrand: '',
    completed: 0,
    total: 3,
    log: [],
    errors: 0,
  };

  try {
    const [brand] = await db.select().from(brandCategories).where(eq(brandCategories.id, brandId));
    if (!brand) {
      return { success: false, functionId: null, labelsCreated: 0, error: 'Brand not found' };
    }

    progress.currentBrand = brand.name;
    progress.log.push(`Starting sync for ${brand.name}...`);
    onProgress?.(progress);

    let functionId = brand.nyckelFunctionId;

    if (!functionId) {
      progress.phase = 'Creating Nyckel function';
      progress.log.push(`Creating classification function: "${brand.name} Authenticator"`);
      onProgress?.(progress);

      try {
        const nyckelFn = await nyckelClient.createFunction(
          `${brand.name} Authenticator`,
          'Image',
          'Classification'
        );
        functionId = nyckelFn.id;
        progress.log.push(`Created function with ID: ${functionId}`);

        await db.update(brandCategories)
          .set({ nyckelFunctionId: functionId })
          .where(eq(brandCategories.id, brandId));
      } catch (err) {
        const msg = (err as Error).message;
        progress.log.push(`Failed to create function: ${msg}`);
        progress.errors++;
        return { success: false, functionId: null, labelsCreated: 0, error: msg };
      }

      await delay(1000);
    } else {
      progress.log.push(`Function already exists: ${functionId}`);
    }

    progress.completed = 1;
    progress.phase = 'Creating Real/Fake labels';
    onProgress?.(progress);

    const existingLabels = await nyckelClient.getLabelsForFunction(functionId);
    const existingLabelNames = existingLabels.map(l => l.name.toLowerCase());

    let labelsCreated = 0;
    let realLabelId: string | null = null;
    let fakeLabelId: string | null = null;

    const existingReal = existingLabels.find(l => l.name.toLowerCase() === 'real');
    const existingFake = existingLabels.find(l => l.name.toLowerCase() === 'fake');

    if (existingReal) {
      realLabelId = existingReal.id;
      progress.log.push(`"Real" label already exists: ${realLabelId}`);
    } else {
      try {
        const realLabel = await nyckelClient.createLabelForFunction(functionId, 'Real');
        realLabelId = realLabel.id;
        labelsCreated++;
        progress.log.push(`Created "Real" label: ${realLabelId}`);
      } catch (err) {
        progress.log.push(`Failed to create "Real" label: ${(err as Error).message}`);
        progress.errors++;
      }
      await delay(500);
    }

    if (existingFake) {
      fakeLabelId = existingFake.id;
      progress.log.push(`"Fake" label already exists: ${fakeLabelId}`);
    } else {
      try {
        const fakeLabel = await nyckelClient.createLabelForFunction(functionId, 'Fake');
        fakeLabelId = fakeLabel.id;
        labelsCreated++;
        progress.log.push(`Created "Fake" label: ${fakeLabelId}`);
      } catch (err) {
        progress.log.push(`Failed to create "Fake" label: ${(err as Error).message}`);
        progress.errors++;
      }
      await delay(500);
    }

    progress.completed = 2;
    progress.phase = 'Syncing local labels';
    onProgress?.(progress);

    const localLabels = await db.select().from(brandLabels)
      .where(eq(brandLabels.brandId, brandId));

    let localUpdated = 0;
    for (const label of localLabels) {
      const nyckelId = label.isAuthentic ? realLabelId : fakeLabelId;
      if (nyckelId && label.nyckelLabelId !== nyckelId) {
        await db.update(brandLabels)
          .set({ nyckelLabelId: nyckelId })
          .where(eq(brandLabels.id, label.id));
        localUpdated++;
      }
    }
    progress.log.push(`Updated ${localUpdated} local labels with Nyckel IDs`);

    await db.update(brandCategories)
      .set({ nyckelSynced: true })
      .where(eq(brandCategories.id, brandId));

    progress.completed = 3;
    progress.phase = 'Complete';
    progress.log.push(`Sync complete for ${brand.name}`);
    onProgress?.(progress);

    return { success: true, functionId, labelsCreated };
  } catch (err) {
    const msg = (err as Error).message;
    progress.log.push(`Sync error: ${msg}`);
    progress.errors++;
    return { success: false, functionId: null, labelsCreated: 0, error: msg };
  }
}

export async function syncAllBrandsToNyckel(
  onProgress?: (progress: SyncProgress) => void
): Promise<{ synced: number; failed: number; total: number }> {
  if (isSyncing) {
    throw new Error('Sync already in progress');
  }

  isSyncing = true;
  const progress: SyncProgress = {
    phase: 'Starting bulk sync',
    currentBrand: '',
    completed: 0,
    total: 0,
    log: [],
    errors: 0,
  };
  currentSyncProgress = progress;

  try {
    const allBrands = await db.select().from(brandCategories);
    progress.total = allBrands.length;
    progress.log.push(`Found ${allBrands.length} brands to sync`);
    onProgress?.(progress);

    let synced = 0;
    let failed = 0;

    for (const brand of allBrands) {
      progress.currentBrand = brand.name;
      progress.phase = `Syncing ${brand.name} (${progress.completed + 1}/${progress.total})`;
      progress.log.push(`\n--- ${brand.name} ---`);
      onProgress?.(progress);

      const result = await syncBrandToNyckel(brand.id, (subProgress) => {
        progress.log = [...progress.log, ...subProgress.log.slice(-1)];
        onProgress?.(progress);
      });

      if (result.success) {
        synced++;
        progress.log.push(`${brand.name}: synced (function: ${result.functionId})`);
      } else {
        failed++;
        progress.errors++;
        progress.log.push(`${brand.name}: FAILED - ${result.error}`);
      }

      progress.completed++;
      onProgress?.(progress);

      await delay(2000);
    }

    progress.phase = 'Complete';
    progress.log.push(`\nBulk sync complete: ${synced} synced, ${failed} failed`);
    onProgress?.(progress);

    return { synced, failed, total: allBrands.length };
  } finally {
    isSyncing = false;
  }
}

export async function getSyncStatus(): Promise<{
  totalBrands: number;
  synced: number;
  unsynced: number;
  totalLabels: number;
  labelsSynced: number;
  brands: Array<{ id: number; name: string; nyckelFunctionId: string | null; synced: boolean }>;
}> {
  const allBrands = await db.select().from(brandCategories);
  const allLabels = await db.select().from(brandLabels);

  const synced = allBrands.filter(b => b.nyckelSynced).length;
  const labelsSynced = allLabels.filter(l => l.nyckelLabelId !== null).length;

  return {
    totalBrands: allBrands.length,
    synced,
    unsynced: allBrands.length - synced,
    totalLabels: allLabels.length,
    labelsSynced,
    brands: allBrands.map(b => ({
      id: b.id,
      name: b.name,
      nyckelFunctionId: b.nyckelFunctionId,
      synced: b.nyckelSynced ?? false,
    })),
  };
}

export async function uploadTrainingImageToBrand(
  brandId: number,
  imageUrl: string,
  isAuthentic: boolean,
  externalId?: string
): Promise<{ success: boolean; sampleId?: string; error?: string }> {
  try {
    const [brand] = await db.select().from(brandCategories).where(eq(brandCategories.id, brandId));
    if (!brand || !brand.nyckelFunctionId) {
      return { success: false, error: 'Brand not synced to Nyckel yet' };
    }

    const labels = await nyckelClient.getLabelsForFunction(brand.nyckelFunctionId);
    const targetLabel = labels.find(l => 
      isAuthentic ? l.name.toLowerCase() === 'real' : l.name.toLowerCase() === 'fake'
    );

    if (!targetLabel) {
      return { success: false, error: `${isAuthentic ? 'Real' : 'Fake'} label not found in Nyckel function` };
    }

    const sampleId = await nyckelClient.addSampleToFunction(
      brand.nyckelFunctionId,
      imageUrl,
      targetLabel.id,
      externalId
    );

    return { success: true, sampleId };
  } catch (err) {
    return { success: false, error: (err as Error).message };
  }
}
