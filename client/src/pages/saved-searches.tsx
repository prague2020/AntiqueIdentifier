import { useQuery, useMutation } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { AppHeader } from '@/components/app-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { Bell, Plus, Trash2, Search, Mail } from 'lucide-react';
import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type SavedSearch = {
  id: number;
  searchName: string;
  searchQuery: string | null;
  categoryFilter: string | null;
  minPrice: string | null;
  maxPrice: string | null;
  listingTypeFilter: string | null;
  emailAlerts: boolean;
  alertFrequency: string;
  lastAlertSent: string | null;
  createdAt: string;
};

export default function SavedSearchesPage() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSearch, setEditingSearch] = useState<SavedSearch | null>(null);

  const [formData, setFormData] = useState({
    searchName: '',
    searchQuery: '',
    categoryFilter: '',
    minPrice: '',
    maxPrice: '',
    listingTypeFilter: '',
    emailAlerts: false,
    alertFrequency: 'daily',
  });

  const { data: savedSearches = [], isLoading } = useQuery<SavedSearch[]>({
    queryKey: ['/api/saved-searches'],
    enabled: isAuthenticated,
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/saved-searches', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/saved-searches'] });
      toast({ title: 'Search saved successfully' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({ title: 'Failed to save search', variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest('DELETE', `/api/saved-searches/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/saved-searches'] });
      toast({ title: 'Search deleted' });
    },
    onError: () => {
      toast({ title: 'Failed to delete search', variant: 'destructive' });
    },
  });

  const resetForm = () => {
    setFormData({
      searchName: '',
      searchQuery: '',
      categoryFilter: '',
      minPrice: '',
      maxPrice: '',
      listingTypeFilter: '',
      emailAlerts: false,
      alertFrequency: 'daily',
    });
    setEditingSearch(null);
  };

  const handleSave = () => {
    if (!formData.searchName.trim()) {
      toast({ title: 'Please enter a search name', variant: 'destructive' });
      return;
    }
    createMutation.mutate(formData);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this saved search?')) {
      deleteMutation.mutate(id);
    }
  };

  const executeSearch = (search: SavedSearch) => {
    const params = new URLSearchParams();
    if (search.searchQuery) params.set('q', search.searchQuery);
    if (search.categoryFilter) params.set('category', search.categoryFilter);
    if (search.minPrice) params.set('minPrice', search.minPrice);
    if (search.maxPrice) params.set('maxPrice', search.maxPrice);
    if (search.listingTypeFilter) params.set('listingType', search.listingTypeFilter);
    
    window.location.href = `/marketplace/browse?${params.toString()}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-6" data-testid="text-page-title">
            Saved Searches
          </h1>
          <Card className="p-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground mb-6">
              Please log in to save and manage your searches.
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
      <AppHeader />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
              Saved Searches
            </h1>
            <p className="text-muted-foreground mt-1">
              Save your searches and get notified when new items match
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} data-testid="button-create-search">
                <Plus className="h-4 w-4 mr-2" />
                New Search
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle data-testid="text-dialog-title">Create Saved Search</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="searchName">Search Name *</Label>
                  <Input
                    id="searchName"
                    value={formData.searchName}
                    onChange={(e) => setFormData({ ...formData, searchName: e.target.value })}
                    placeholder="e.g., Victorian Furniture"
                    data-testid="input-search-name"
                  />
                </div>
                <div>
                  <Label htmlFor="searchQuery">Keywords</Label>
                  <Input
                    id="searchQuery"
                    value={formData.searchQuery}
                    onChange={(e) => setFormData({ ...formData, searchQuery: e.target.value })}
                    placeholder="Search terms..."
                    data-testid="input-search-query"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="categoryFilter">Category</Label>
                    <Select value={formData.categoryFilter} onValueChange={(value) => setFormData({ ...formData, categoryFilter: value })}>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Any category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Any category</SelectItem>
                        <SelectItem value="Furniture">Furniture</SelectItem>
                        <SelectItem value="Ceramics">Ceramics</SelectItem>
                        <SelectItem value="Jewelry">Jewelry</SelectItem>
                        <SelectItem value="Art">Art</SelectItem>
                        <SelectItem value="Books">Books</SelectItem>
                        <SelectItem value="Textiles">Textiles</SelectItem>
                        <SelectItem value="Glass">Glass</SelectItem>
                        <SelectItem value="Metalwork">Metalwork</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="listingTypeFilter">Listing Type</Label>
                    <Select value={formData.listingTypeFilter} onValueChange={(value) => setFormData({ ...formData, listingTypeFilter: value })}>
                      <SelectTrigger data-testid="select-listing-type">
                        <SelectValue placeholder="Any type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Any type</SelectItem>
                        <SelectItem value="fixed">Buy Now</SelectItem>
                        <SelectItem value="auction">Auction</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="minPrice">Min Price</Label>
                    <Input
                      id="minPrice"
                      type="number"
                      value={formData.minPrice}
                      onChange={(e) => setFormData({ ...formData, minPrice: e.target.value })}
                      placeholder="0"
                      data-testid="input-min-price"
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxPrice">Max Price</Label>
                    <Input
                      id="maxPrice"
                      type="number"
                      value={formData.maxPrice}
                      onChange={(e) => setFormData({ ...formData, maxPrice: e.target.value })}
                      placeholder="No limit"
                      data-testid="input-max-price"
                    />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="emailAlerts">Email Alerts</Label>
                    </div>
                    <Switch
                      id="emailAlerts"
                      checked={formData.emailAlerts}
                      onCheckedChange={(checked) => setFormData({ ...formData, emailAlerts: checked })}
                      data-testid="switch-email-alerts"
                    />
                  </div>
                  {formData.emailAlerts && (
                    <div>
                      <Label htmlFor="alertFrequency">Alert Frequency</Label>
                      <Select value={formData.alertFrequency} onValueChange={(value) => setFormData({ ...formData, alertFrequency: value })}>
                        <SelectTrigger data-testid="select-alert-frequency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="instant">Instant</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} data-testid="button-cancel">
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={createMutation.isPending} data-testid="button-save-search">
                  {createMutation.isPending ? 'Saving...' : 'Save Search'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6">
                <Skeleton className="h-6 w-48 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </Card>
            ))}
          </div>
        ) : savedSearches.length === 0 ? (
          <Card className="p-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Saved Searches</h2>
            <p className="text-muted-foreground mb-6">
              Create your first saved search to get notified about new listings.
            </p>
            <Button onClick={() => setIsDialogOpen(true)} data-testid="button-create-first-search">
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Search
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {savedSearches.map((search) => (
              <Card key={search.id} className="p-6" data-testid={`card-search-${search.id}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-search-name-${search.id}`}>
                      {search.searchName}
                    </h3>
                    {search.searchQuery && (
                      <p className="text-sm text-muted-foreground">
                        <strong>Keywords:</strong> {search.searchQuery}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(search.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-${search.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  {search.categoryFilter && (
                    <p><strong>Category:</strong> {search.categoryFilter}</p>
                  )}
                  {search.listingTypeFilter && (
                    <p><strong>Type:</strong> {search.listingTypeFilter === 'fixed' ? 'Buy Now' : 'Auction'}</p>
                  )}
                  {(search.minPrice || search.maxPrice) && (
                    <p>
                      <strong>Price:</strong> ${search.minPrice || '0'} - ${search.maxPrice || '∞'}
                    </p>
                  )}
                  {search.emailAlerts && (
                    <div className="flex items-center gap-2 text-primary">
                      <Bell className="h-3 w-3" />
                      <span>Alerts: {search.alertFrequency}</span>
                    </div>
                  )}
                </div>

                <Button 
                  className="w-full" 
                  onClick={() => executeSearch(search)}
                  data-testid={`button-run-search-${search.id}`}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Run Search
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
