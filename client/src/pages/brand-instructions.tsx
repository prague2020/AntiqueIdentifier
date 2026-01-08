import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Search, 
  Upload, 
  Scissors, 
  Tag, 
  Trash2, 
  CheckCircle,
  AlertTriangle,
  Info,
  ExternalLink,
  Layers,
  FolderTree,
  Image
} from "lucide-react";

export default function BrandInstructions() {
  const lvBags = [
    "Neverfull", "Speedy", "Alma", "Pochette Metis", "Capucines", "Dauphine",
    "Petit Sac Plat", "OnTheGo", "Multi Pochette", "Boulogne", "Artsy",
    "Keepall", "Noe", "Palm Springs", "Favorite"
  ];

  const lvWallets = [
    "Zippy Wallet", "Sarah Wallet", "Victorine Wallet", "Key Pouch",
    "Card Holder", "Passport Cover", "Clemence Wallet", "Pochette Felicie"
  ];

  const lvAccessories = [
    "Belt", "LV Initiales Belt", "Sunglasses", "Scarf", "Bandeau",
    "Keychain", "Luggage Tag"
  ];

  const lvShoes = [
    "Sneakers", "Archlight", "Trainer", "Run Away", "Loafers"
  ];

  const lvPatterns = [
    "Monogram Canvas", "Damier Ebene", "Damier Azur", "Epi Leather",
    "Empreinte Leather", "Vernis"
  ];

  const lvDetails = [
    "Date Code", "Stitching", "Hardware", "Zipper", "Stamp",
    "Made in France Tag", "Dust Bag", "Box"
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/admin/brands">
          <Button variant="ghost" className="mb-6" data-testid="button-back-brands">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Brand Management
          </Button>
        </Link>

        <div className="space-y-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Brand Management Instructions</h1>
            <p className="text-muted-foreground text-lg">
              Hierarchical Data Entry Guide for Fake Detection AI Training
            </p>
          </div>

          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Access Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-medium">Production URL:</span>
                <a 
                  href="https://mettiart.live/admin/brands" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-muted px-2 py-1 rounded text-sm hover:underline"
                >
                  mettiart.live/admin/brands
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Password:</span>
                <code className="bg-muted px-2 py-1 rounded text-sm font-bold">Metti</code>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/50 bg-blue-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderTree className="h-5 w-5 text-blue-500" />
                Understanding the Hierarchical Structure
              </CardTitle>
              <CardDescription>
                The system is organized in three levels for better AI training
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">1</span>
                    </div>
                    <h4 className="font-semibold">Brands</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Parent categories like Louis Vuitton, Gucci, Chanel. Select a brand first to see its products.
                  </p>
                </div>
                <div className="bg-background border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">2</span>
                    </div>
                    <h4 className="font-semibold">Product Labels</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Specific product types with Real/Fake designation (e.g., "Speedy 25 - Real" or "Neverfull - Fake").
                  </p>
                </div>
                <div className="bg-background border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">3</span>
                    </div>
                    <h4 className="font-semibold">Training Images</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Photos assigned to labels. Each image trains the AI to recognize that specific product type.
                  </p>
                </div>
              </div>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2">How Labels Appear in the AI System (Nyckel):</p>
                <div className="space-y-1 text-sm">
                  <code className="block text-green-600">"Louis Vuitton - Real Speedy 25"</code>
                  <code className="block text-red-600">"Louis Vuitton - Fake Speedy 25"</code>
                  <code className="block text-green-600">"Gucci - Real Dionysus"</code>
                  <code className="block text-red-600">"Gucci - Fake Dionysus"</code>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Format: [Brand Name] - [Real/Fake] [Product Type]
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-500/50 bg-amber-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Current Focus: Louis Vuitton
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We are currently building the training dataset for <strong>Louis Vuitton</strong> products. 
                Please focus all efforts on LV items until further notice.
              </p>
              <p className="mt-2 font-medium text-amber-600">
                When Louis Vuitton is complete, notify Matt and we will move on to the next brand.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5" />
                Three-Panel Interface Guide
              </CardTitle>
              <CardDescription>
                How to navigate the brand management tool
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold">Left Panel: Brands</h4>
                  <p className="text-sm text-muted-foreground">
                    Shows all luxury brands. Click on a brand to select it. The selected brand will be highlighted.
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    To add a new brand, use the input field at the top and click the + button.
                  </p>
                </div>
                
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold">Middle Panel: Product Labels</h4>
                  <p className="text-sm text-muted-foreground">
                    Shows labels for the selected brand. Each label has a Real/Fake toggle and shows the image count.
                  </p>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs"><strong>To create a label:</strong></p>
                    <ol className="list-decimal list-inside text-xs text-muted-foreground space-y-1">
                      <li>Type the product name (e.g., "Speedy 25")</li>
                      <li>Toggle the Real/Fake switch</li>
                      <li>Press Enter or click the + button</li>
                    </ol>
                  </div>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold">Right Panel: Training Images</h4>
                  <p className="text-sm text-muted-foreground">
                    Shows all images for the selected brand. Each image has a dropdown to assign/change its label.
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Images are filtered by the brand you selected, not by individual labels.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                How to Search for Real vs. Fake Images
              </CardTitle>
              <CardDescription>
                Use Google to find comparison images for training
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2">Search Format:</p>
                <code className="text-primary">"Real [product name] vs Fake [product name]"</code>
              </div>
              
              <Separator />

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge>Bags</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvBags.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge>Wallets & Small Leather Goods</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvWallets.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge>Belts & Accessories</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvAccessories.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge>Shoes</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvShoes.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge variant="secondary">Patterns/Materials</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvPatterns.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge variant="secondary">Authentication Details</Badge>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {lvDetails.map((item) => (
                    <div key={item} className="text-sm text-muted-foreground">
                      Louis Vuitton {item}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5" />
                Creating Product Labels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                For each product type, you need TWO labels - one for Real and one for Fake:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-semibold text-green-600 mb-1">Real Label</p>
                  <p className="text-sm text-muted-foreground">Toggle set to "Real"</p>
                  <code className="text-xs block mt-2">Example: "Speedy 25" with Real toggle ON</code>
                  <p className="text-xs text-muted-foreground mt-1">Creates: "Louis Vuitton - Real Speedy 25"</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="font-semibold text-red-600 mb-1">Fake Label</p>
                  <p className="text-sm text-muted-foreground">Toggle set to "Fake"</p>
                  <code className="text-xs block mt-2">Example: "Speedy 25" with Fake toggle ON</code>
                  <p className="text-xs text-muted-foreground mt-1">Creates: "Louis Vuitton - Fake Speedy 25"</p>
                </div>
              </div>
              
              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Step-by-Step Label Creation:</h4>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Select a brand from the left panel (e.g., Louis Vuitton)</li>
                  <li>In the middle panel, type the product name (e.g., "Speedy 25")</li>
                  <li>Set the Real/Fake toggle appropriately</li>
                  <li>Press Enter or click the + button to create</li>
                  <li>Repeat to create the opposite label (Real/Fake pair)</li>
                </ol>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2">Naming Tips:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Use exact product names from the brand's catalog</li>
                  <li>Include size/variant if important (e.g., "Speedy 25" vs "Speedy 30")</li>
                  <li>Be consistent with naming across the dataset</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Uploading Single Images
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                For images that show ONLY a real item OR ONLY a fake item:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Select the brand from the left panel</li>
                <li>In the right panel, use the upload section:
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li><strong>Upload File:</strong> Click the upload area to select an image</li>
                    <li><strong>Add by URL:</strong> Paste the image URL</li>
                  </ul>
                </li>
                <li>After uploading, the image appears in the grid</li>
                <li>Use the dropdown on the image to assign the correct label</li>
              </ol>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2 flex items-center gap-2">
                  <Image className="h-4 w-4" /> Image Assignment:
                </p>
                <p className="text-sm text-muted-foreground">
                  Each image in the grid has a dropdown menu. Use it to select which label the image belongs to.
                  This allows you to easily recategorize images if you make a mistake.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scissors className="h-5 w-5 text-primary" />
                Using the Split Image Tool
              </CardTitle>
              <CardDescription>
                For side-by-side comparison images
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Many comparison images show real and fake items SIDE BY SIDE. 
                The Split Image Tool handles these automatically.
              </p>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <p className="font-semibold mb-2">How it works:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>The tool splits the image exactly in half vertically</li>
                  <li><strong className="text-green-600">Left half</strong> - typically the REAL item</li>
                  <li><strong className="text-red-600">Right half</strong> - typically the FAKE item</li>
                  <li>You assign a label to EACH half separately using dropdowns</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Step-by-Step:</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>Select the brand from the left panel first</li>
                  <li>Scroll to the "Split Side-by-Side Image" section</li>
                  <li>Click the upload area to select your comparison image</li>
                  <li>The original image will appear with a preview</li>
                  <li>Click <strong>"Split Image"</strong> button</li>
                  <li>Two halves appear with dropdown menus:
                    <ul className="list-disc list-inside ml-6 mt-1">
                      <li><span className="text-green-600">Left dropdown</span> - select the Real label</li>
                      <li><span className="text-red-600">Right dropdown</span> - select the Fake label</li>
                    </ul>
                  </li>
                  <li>Click <strong>"Upload Both Images"</strong></li>
                </ol>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2 flex items-center gap-2">
                  <Info className="h-4 w-4" /> Tips:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>If the image has fake on left and real on right, just swap the label selections</li>
                  <li>The dropdowns show all labels for the selected brand</li>
                  <li>Make sure both dropdowns have a label selected before uploading</li>
                  <li>Works best with images where the division is clearly in the center</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trash2 className="h-5 w-5" />
                Managing & Deleting Images
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                You can easily fix mistakes or remove poor-quality images:
              </p>
              
              <div>
                <h4 className="font-semibold mb-2">To Change an Image's Label:</h4>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Find the image in the right panel grid</li>
                  <li>Use the dropdown menu on the image</li>
                  <li>Select the correct label</li>
                  <li>The change is saved automatically</li>
                </ol>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-semibold mb-2">To Delete an Image:</h4>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Find the image in the grid</li>
                  <li>Hover over the image - a red X button appears</li>
                  <li>Click the X button to delete</li>
                  <li>The image is removed from both the database and AI training</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 text-green-600">DO Upload:</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Clear, well-lit photos</li>
                  <li>Multiple angles (front, back, interior, hardware, stitching)</li>
                  <li>Close-up detail shots</li>
                  <li>Images that clearly show authentication markers</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-red-600">DON'T Upload:</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Blurry or low-resolution images</li>
                  <li>Images with watermarks covering key details</li>
                  <li>Images where you can't clearly see the product</li>
                  <li>Duplicate images</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Quantity Goals (per label):</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-2xl font-bold">10-20</p>
                    <p className="text-sm text-muted-foreground">Minimum</p>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <p className="text-2xl font-bold">50+</p>
                    <p className="text-sm text-muted-foreground">Good</p>
                  </div>
                  <div className="bg-green-500/10 p-3 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">100+</p>
                    <p className="text-sm text-muted-foreground">Excellent</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Each label needs enough images for the AI to learn patterns
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Complete Workflow Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li><strong>Log in</strong> to the Brand Management Tool with password "Metti"</li>
                <li><strong>Select a brand</strong> from the left panel (e.g., Louis Vuitton)</li>
                <li><strong>Create labels</strong> in the middle panel:
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li>Add "Speedy 25" with Real toggle = creates "Louis Vuitton - Real Speedy 25"</li>
                    <li>Add "Speedy 25" with Fake toggle = creates "Louis Vuitton - Fake Speedy 25"</li>
                  </ul>
                </li>
                <li><strong>Search Google</strong> using "Real [product] vs Fake [product]" format</li>
                <li><strong>For side-by-side images:</strong> Use the Split Image Tool
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li>Upload the comparison image</li>
                    <li>Click "Split Image"</li>
                    <li>Assign Real label to left half, Fake label to right half</li>
                    <li>Click "Upload Both Images"</li>
                  </ul>
                </li>
                <li><strong>For single images:</strong> Upload and assign the correct label using the dropdown</li>
                <li><strong>Review</strong> your uploads in the image grid</li>
                <li><strong>Fix mistakes</strong> by changing labels or deleting images</li>
                <li><strong>Repeat</strong> for all products on the list</li>
              </ol>
            </CardContent>
          </Card>

          <div className="text-center py-8">
            <Link href="/admin/brands">
              <Button size="lg" data-testid="button-go-to-tool">
                <ExternalLink className="h-4 w-4 mr-2" />
                Go to Brand Management Tool
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
