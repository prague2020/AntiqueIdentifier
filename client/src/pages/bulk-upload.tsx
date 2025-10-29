import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Upload, Download, FileSpreadsheet, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

type UploadResult = {
  success: number;
  failed: number;
  errors: Array<{ row: number; error: string }>;
};

export default function BulkUploadPage() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/listings/bulk-upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }
      return response.json();
    },
    onSuccess: (data: UploadResult) => {
      setUploadResult(data);
      toast({
        title: 'Upload Complete',
        description: `${data.success} listings created successfully${data.failed > 0 ? `, ${data.failed} failed` : ''}`,
      });
      setFile(null);
    },
    onError: (error: Error) => {
      toast({
        title: 'Upload Failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const downloadTemplate = () => {
    const csvContent = [
      'title,description,category,price,listingType,condition,location,imageUrl',
      'Victorian Oak Chair,Beautiful antique chair from 1890,Furniture,450,fixed,Excellent,New York NY,https://example.com/chair.jpg',
      'Chinese Vase,Ming Dynasty replica vase,Ceramics,1200,auction,Good,Los Angeles CA,',
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'listing-template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadResult(null);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    uploadMutation.mutate(file);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-6" data-testid="text-page-title">
            Bulk Upload
          </h1>
          <Card className="p-12 text-center">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground mb-6">
              Please log in to access bulk upload features.
            </p>
            <Button onClick={() => window.location.href = '/api/login'} data-testid="button-login">
              Log In
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-page-title">
            Bulk Upload Listings
          </h1>
          <p className="text-muted-foreground">
            Upload multiple listings at once using a CSV file
          </p>
        </div>

        {/* Instructions */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">How It Works</h2>
          <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
            <li>Download the CSV template below</li>
            <li>Fill in your listing information (one row per item)</li>
            <li>Upload the completed CSV file</li>
            <li>Review results and fix any errors</li>
          </ol>
        </Card>

        {/* Template Download */}
        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <FileSpreadsheet className="h-10 w-10 text-primary mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">CSV Template</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Download the template to get started with the correct format
                </p>
                <Button 
                  variant="outline" 
                  onClick={downloadTemplate}
                  data-testid="button-download-template"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Template
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* File Upload */}
        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-foreground mb-4">Upload CSV File</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="csvFile">Select CSV File</Label>
              <Input
                id="csvFile"
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                data-testid="input-csv-file"
                className="mt-2"
              />
            </div>
            {file && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileSpreadsheet className="h-4 w-4" />
                <span>{file.name}</span>
                <span>({(file.size / 1024).toFixed(1)} KB)</span>
              </div>
            )}
            <Button
              onClick={handleUpload}
              disabled={!file || uploadMutation.isPending}
              data-testid="button-upload"
            >
              {uploadMutation.isPending ? (
                'Uploading...'
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Listings
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Results */}
        {uploadResult && (
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Upload Results</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="text-sm">
                    <strong>{uploadResult.success}</strong> successful
                  </span>
                </div>
                {uploadResult.failed > 0 && (
                  <div className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <span className="text-sm">
                      <strong>{uploadResult.failed}</strong> failed
                    </span>
                  </div>
                )}
              </div>

              {uploadResult.errors.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    <h4 className="font-semibold text-foreground">Errors</h4>
                  </div>
                  <div className="space-y-2">
                    {uploadResult.errors.map((error, index) => (
                      <div key={index} className="text-sm bg-destructive/10 p-3 rounded-md">
                        <span className="font-semibold">Row {error.row}:</span> {error.error}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
