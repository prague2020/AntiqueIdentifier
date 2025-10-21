import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ImportProgress {
  total: number;
  processed: number;
  successful: number;
  failed: number;
  duplicates: number;
  errors: string[];
  currentItem?: string;
  isComplete: boolean;
}

export default function ImportPage() {
  const [maxItems, setMaxItems] = useState(20);
  const [batchSize, setBatchSize] = useState(10);
  const [pollingEnabled, setPollingEnabled] = useState(false);

  // Poll for progress while import is running
  const { data: progress } = useQuery<ImportProgress>({
    queryKey: ['/api/import/progress'],
    refetchInterval: pollingEnabled ? 2000 : false,
  });

  // Stop polling when import completes
  useEffect(() => {
    if (progress?.isComplete) {
      setPollingEnabled(false);
    }
  }, [progress?.isComplete]);

  const startImportMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('/api/import/start', {
        method: 'POST',
        body: JSON.stringify({ maxItems, batchSize }),
      });
    },
    onSuccess: () => {
      setPollingEnabled(true);
      queryClient.invalidateQueries({ queryKey: ['/api/import/progress'] });
    },
  });

  const isImportRunning = progress && !progress.isComplete && progress.total > 0;
  const progressPercent = progress && progress.total > 0 
    ? Math.round((progress.processed / progress.total) * 100)
    : 0;

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-import">Import Smithsonian Data</h1>
          <p className="text-muted-foreground">
            Import Eastern art objects from the Smithsonian's Freer & Sackler Galleries into your database and Nyckel search function. Duplicates are automatically skipped.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Import Configuration</CardTitle>
            <CardDescription>
              Configure and start the import process. Images will be uploaded to Nyckel for training and item details will be stored in the database.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="maxItems">Maximum Items</Label>
                <Input
                  id="maxItems"
                  type="number"
                  min={1}
                  max={1000}
                  value={maxItems}
                  onChange={(e) => setMaxItems(parseInt(e.target.value) || 20)}
                  disabled={!!isImportRunning}
                  data-testid="input-max-items"
                />
                <p className="text-xs text-muted-foreground">
                  Number of NEW items to import (1-1000)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="batchSize">Batch Size</Label>
                <Input
                  id="batchSize"
                  type="number"
                  min={1}
                  max={100}
                  value={batchSize}
                  onChange={(e) => setBatchSize(parseInt(e.target.value) || 10)}
                  disabled={!!isImportRunning}
                  data-testid="input-batch-size"
                />
                <p className="text-xs text-muted-foreground">
                  Items to fetch per API call (1-100)
                </p>
              </div>
            </div>

            <Button
              onClick={() => startImportMutation.mutate()}
              disabled={!!isImportRunning || startImportMutation.isPending}
              className="w-full"
              data-testid="button-start-import"
            >
              {isImportRunning ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Import Running...
                </>
              ) : startImportMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Starting...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Start Import
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {progress && progress.total > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Import Progress</CardTitle>
              <CardDescription>
                {progress.isComplete 
                  ? 'Import completed'
                  : `Importing items from Smithsonian...`
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span data-testid="text-progress-label">
                    {progress.processed} / {progress.total} items processed
                  </span>
                  <span data-testid="text-progress-percent">{progressPercent}%</span>
                </div>
                <Progress value={progressPercent} data-testid="progress-bar" />
              </div>

              {progress.currentItem && !progress.isComplete && (
                <div className="text-sm text-muted-foreground" data-testid="text-current-item">
                  Currently processing: {progress.currentItem}
                </div>
              )}

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">New Items</span>
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-successful-count">{progress.successful}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium">Duplicates</span>
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-duplicates-count">{progress.duplicates}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-medium">Failed</span>
                  </div>
                  <p className="text-2xl font-bold" data-testid="text-failed-count">{progress.failed}</p>
                </div>
              </div>

              {progress.isComplete && (
                <Alert>
                  <CheckCircle2 className="h-4 w-4" />
                  <AlertTitle>Import Complete</AlertTitle>
                  <AlertDescription>
                    Successfully imported {progress.successful} new items.
                    {progress.duplicates > 0 && ` ${progress.duplicates} duplicates were skipped.`}
                    {progress.failed > 0 && ` ${progress.failed} items failed.`}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}

        {progress && progress.errors.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-destructive">Errors</CardTitle>
              <CardDescription>
                {progress.errors.length} error(s) occurred during import
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                <div className="space-y-2">
                  {progress.errors.map((error, index) => (
                    <div 
                      key={index} 
                      className="text-sm text-destructive font-mono"
                      data-testid={`error-${index}`}
                    >
                      {error}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
