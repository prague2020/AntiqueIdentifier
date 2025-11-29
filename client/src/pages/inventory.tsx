import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Package,
  Plus,
  Search,
  Edit,
  Trash2,
  DollarSign,
  ImageIcon,
  Tag,
  ExternalLink,
} from "lucide-react";
import type { UserInventory, Listing } from "@shared/schema";

const editFormSchema = z.object({
  itemName: z.string().min(1, "Item name is required"),
  category: z.string().optional(),
  description: z.string().optional(),
  maker: z.string().optional(),
  dateCreated: z.string().optional(),
  culture: z.string().optional(),
  estimatedValueMin: z.string().optional(),
  estimatedValueMax: z.string().optional(),
});

type EditFormData = z.infer<typeof editFormSchema>;

export default function InventoryPage() {
  const [, setLocation] = useLocation();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("recent");
  const [editingItem, setEditingItem] = useState<UserInventory | null>(null);
  const [deletingItem, setDeletingItem] = useState<UserInventory | null>(null);

  // Fetch inventory
  const {
    data: inventory = [],
    isLoading: inventoryLoading,
  } = useQuery<UserInventory[]>({
    queryKey: ["/api/inventory"],
    enabled: isAuthenticated,
  });

  // Fetch user's listings to check which inventory items are already listed
  const { data: userListings = [] } = useQuery<Listing[]>({
    queryKey: ["/api/listings"],
    enabled: isAuthenticated,
  });

  // Create a map of inventoryId -> active listing for quick lookup
  const activeListingsByInventoryId = useMemo(() => {
    const map = new Map<number, Listing>();
    userListings.forEach((listing) => {
      if (listing.inventoryId && listing.status === 'active') {
        map.set(listing.inventoryId, listing);
      }
    });
    return map;
  }, [userListings]);

  // Edit form
  const form = useForm<EditFormData>({
    resolver: zodResolver(editFormSchema),
    defaultValues: {
      itemName: "",
      category: "",
      description: "",
      maker: "",
      dateCreated: "",
      culture: "",
      estimatedValueMin: "",
      estimatedValueMax: "",
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: EditFormData }) => {
      const response = await apiRequest("PATCH", `/api/inventory/${id}`, {
        ...data,
        estimatedValueMin: data.estimatedValueMin
          ? parseFloat(data.estimatedValueMin)
          : null,
        estimatedValueMax: data.estimatedValueMax
          ? parseFloat(data.estimatedValueMax)
          : null,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      setEditingItem(null);
      form.reset();
      toast({
        title: "Item Updated",
        description: "Your inventory item has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/inventory/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      setDeletingItem(null);
      toast({
        title: "Item Deleted",
        description: "Your inventory item has been removed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Delete Failed",
        description: error.message || "Failed to delete item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Calculate stats
  const stats = useMemo(() => {
    const totalItems = inventory.length;
    const totalValue = inventory.reduce((sum, item) => {
      const min = parseFloat(item.estimatedValueMin || "0");
      const max = parseFloat(item.estimatedValueMax || "0");
      return sum + (max || min);
    }, 0);
    return { totalItems, totalValue };
  }, [inventory]);

  // Get unique categories
  const categories = useMemo(() => {
    const categoryMap = new Map<string, number>();
    inventory.forEach((item) => {
      if (item.category) {
        categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + 1);
      }
    });
    return Array.from(categoryMap.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [inventory]);

  // Filter and sort inventory
  const filteredInventory = useMemo(() => {
    let filtered = [...inventory];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.itemName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter((item) => item.category === categoryFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return (a.itemName || "").localeCompare(b.itemName || "");
        case "value-high":
          const aMax = parseFloat(a.estimatedValueMax || "0");
          const bMax = parseFloat(b.estimatedValueMax || "0");
          return bMax - aMax;
        case "value-low":
          const aMin = parseFloat(a.estimatedValueMin || "0");
          const bMin = parseFloat(b.estimatedValueMin || "0");
          return aMin - bMin;
        case "recent":
        default:
          return (
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
          );
      }
    });

    return filtered;
  }, [inventory, searchQuery, categoryFilter, sortBy]);

  // Handle edit
  const handleEdit = (item: UserInventory) => {
    setEditingItem(item);
    form.reset({
      itemName: item.itemName || "",
      category: item.category || "",
      description: item.description || "",
      maker: item.maker || "",
      dateCreated: item.dateCreated || "",
      culture: item.culture || "",
      estimatedValueMin: item.estimatedValueMin || "",
      estimatedValueMax: item.estimatedValueMax || "",
    });
  };

  // Handle save edit
  const handleSaveEdit = (data: EditFormData) => {
    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, data });
    }
  };

  // Handle delete
  const handleDelete = () => {
    if (deletingItem) {
      deleteMutation.mutate(deletingItem.id);
    }
  };

  // Redirect if not authenticated
  if (!authLoading && !isAuthenticated) {
    setLocation("/");
    return null;
  }

  const isLoading = authLoading || inventoryLoading;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Package className="h-7 w-7 text-primary" />
              <h1 className="text-2xl font-bold text-foreground" data-testid="heading-inventory">
                My Inventory
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/identify">
                <Button variant="outline" data-testid="link-identifier">
                  <Search className="h-4 w-4 mr-2" />
                  Identify Antique
                </Button>
              </Link>
              <Link href="/identify">
                <Button data-testid="button-add-item">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Items</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-total-items">
                {stats.totalItems}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Estimated Total Value</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-total-value">
                ${stats.totalValue.toLocaleString()}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.name} value={cat.name}>
                  {cat.name} ({cat.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recently Added</SelectItem>
              <SelectItem value="name-asc">Name A-Z</SelectItem>
              <SelectItem value="value-high">Value High-Low</SelectItem>
              <SelectItem value="value-low">Value Low-High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardHeader className="p-0">
                  <Skeleton className="aspect-video w-full rounded-t-lg" />
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                </CardContent>
                <CardFooter className="p-4 pt-0 gap-2">
                  <Skeleton className="h-9 flex-1" />
                  <Skeleton className="h-9 flex-1" />
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredInventory.length === 0 && (
          <Card className="p-12">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1" data-testid="heading-empty">
                  No items in your inventory yet
                </h3>
                <p className="text-muted-foreground mb-4">
                  Start by identifying an antique
                </p>
                <Link href="/">
                  <Button data-testid="button-identify-antique">
                    <Search className="h-4 w-4 mr-2" />
                    Identify Antique
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        {/* Grid Layout */}
        {!isLoading && filteredInventory.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredInventory.map((item) => {
              const minValue = parseFloat(item.estimatedValueMin || "0");
              const maxValue = parseFloat(item.estimatedValueMax || "0");

              return (
                <Card key={item.id} className="flex flex-col" data-testid={`card-item-${item.id}`}>
                  <CardHeader className="p-0">
                    {item.imageUrl ? (
                      <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
                        <img
                          src={item.imageUrl}
                          alt={item.itemName || "Antique"}
                          className="w-full h-full object-cover"
                          data-testid={`img-item-${item.id}`}
                        />
                      </div>
                    ) : (
                      <div className="aspect-video w-full bg-muted rounded-t-lg flex items-center justify-center">
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="p-4 flex-1">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-name-${item.id}`}>
                      {item.itemName || "Untitled Item"}
                    </h3>
                    {item.category && (
                      <Badge variant="secondary" className="mb-2" data-testid={`badge-category-${item.id}`}>
                        {item.category}
                      </Badge>
                    )}
                    {(minValue > 0 || maxValue > 0) && (
                      <p className="text-sm text-muted-foreground mb-2" data-testid={`text-value-${item.id}`}>
                        <DollarSign className="inline h-3 w-3" />
                        {minValue > 0 && maxValue > 0
                          ? `$${minValue.toLocaleString()} - $${maxValue.toLocaleString()}`
                          : minValue > 0
                          ? `$${minValue.toLocaleString()}`
                          : `$${maxValue.toLocaleString()}`}
                      </p>
                    )}
                    {item.createdAt && (
                      <p className="text-xs text-muted-foreground" data-testid={`text-date-${item.id}`}>
                        Added {format(new Date(item.createdAt), "MMM d, yyyy")}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter className="p-4 pt-0 gap-2 flex flex-wrap">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(item)}
                      className="flex-1"
                      data-testid={`button-edit-${item.id}`}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    {activeListingsByInventoryId.has(item.id) ? (
                      <Link href={`/listing/${activeListingsByInventoryId.get(item.id)!.id}`} className="flex-1">
                        <Button size="sm" variant="secondary" className="w-full" data-testid={`button-view-listing-${item.id}`}>
                          <ExternalLink className="h-4 w-4 mr-1" />
                          View Listing
                        </Button>
                      </Link>
                    ) : (
                      <Link href={`/list/${item.id}`} className="flex-1">
                        <Button size="sm" className="w-full" data-testid={`button-sell-${item.id}`}>
                          <Tag className="h-4 w-4 mr-1" />
                          Sell
                        </Button>
                      </Link>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeletingItem(item)}
                      className="text-destructive hover:text-destructive"
                      data-testid={`button-delete-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </main>

      {/* Edit Dialog */}
      <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-edit">
          <DialogHeader>
            <DialogTitle>Edit Item</DialogTitle>
            <DialogDescription>
              Update the details of your inventory item.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSaveEdit)} className="space-y-4">
              <FormField
                control={form.control}
                name="itemName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item Name *</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-edit-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-edit-category" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} data-testid="input-edit-description" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="maker"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maker</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-edit-maker" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dateCreated"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date Created</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g., 1850s" data-testid="input-edit-date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="culture"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Culture</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-edit-culture" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="estimatedValueMin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estimated Value Min ($)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          data-testid="input-edit-value-min"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="estimatedValueMax"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estimated Value Max ($)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          data-testid="input-edit-value-max"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingItem(null)}
                  data-testid="button-cancel-edit"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateMutation.isPending}
                  data-testid="button-save-edit"
                >
                  {updateMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingItem} onOpenChange={(open) => !open && setDeletingItem(null)}>
        <AlertDialogContent data-testid="dialog-delete">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deletingItem?.itemName}" from your inventory.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
