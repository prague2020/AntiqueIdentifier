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
  ExternalLink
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
              Data Entry Guide for Fake Detection AI Training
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
                <code className="bg-muted px-2 py-1 rounded text-sm">
                  https://metti-art.replit.app/admin/brands
                </code>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Password:</span>
                <code className="bg-muted px-2 py-1 rounded text-sm font-bold">Metti</code>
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
                Understanding Labels (Classes)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Labels are categories that tell the AI what an image represents. For each brand, you need TWO labels:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-semibold text-green-600 mb-1">"Louis Vuitton"</p>
                  <p className="text-sm text-muted-foreground">For AUTHENTIC/REAL products only</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="font-semibold text-red-600 mb-1">"Fake Louis Vuitton"</p>
                  <p className="text-sm text-muted-foreground">For COUNTERFEIT/FAKE products only</p>
                </div>
              </div>
              
              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Creating New Labels:</h4>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Look at the "Brand Classes" panel on the left</li>
                  <li>Type the new label name in the text field</li>
                  <li>Click the <strong>+</strong> button to create it</li>
                  <li>The label will appear in the list</li>
                </ol>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2">Label Naming Rules:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Authentic items: Use brand name only (e.g., "Louis Vuitton")</li>
                  <li>Counterfeit items: Prefix with "Fake" (e.g., "Fake Louis Vuitton")</li>
                  <li>Unknown product type: Use "General" or "Fake General"</li>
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
                <li>Click on the appropriate label in the left panel</li>
                <li>Use either method:
                  <ul className="list-disc list-inside ml-6 mt-1">
                    <li><strong>Upload File:</strong> Click the file input and select an image</li>
                    <li><strong>Add by URL:</strong> Paste the image URL and click upload</li>
                  </ul>
                </li>
                <li>The image will appear in the grid on the right</li>
              </ol>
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
                Many of the best comparison images show real and fake items SIDE BY SIDE. 
                The Split Image Tool handles these automatically.
              </p>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <p className="font-semibold mb-2">How it works:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>The tool assumes <strong className="text-green-600">REAL is on the LEFT</strong></li>
                  <li>And <strong className="text-red-600">FAKE is on the RIGHT</strong></li>
                  <li>It splits the image exactly in half</li>
                  <li>You assign labels to each half separately</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Step-by-Step:</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>Scroll down to the "Split Side-by-Side Image" section</li>
                  <li>Click the dashed upload area to select your comparison image</li>
                  <li>The original image will appear with a preview</li>
                  <li>Click <strong>"Split Image"</strong> button</li>
                  <li>Two halves will appear:
                    <ul className="list-disc list-inside ml-6 mt-1">
                      <li><span className="text-green-600">Left half (green border)</span> = REAL item</li>
                      <li><span className="text-red-600">Right half (red border)</span> = FAKE item</li>
                    </ul>
                  </li>
                  <li>Use the dropdown under each half to select the appropriate label</li>
                  <li>Click <strong>"Upload Both Images"</strong></li>
                </ol>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="font-medium mb-2 flex items-center gap-2">
                  <Info className="h-4 w-4" /> Tips:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>If a side-by-side image has fake on left and real on right, swap the labels when selecting</li>
                  <li>Make sure both dropdowns have a label selected before uploading</li>
                  <li>The tool works best with images where the division is clearly in the center</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trash2 className="h-5 w-5" />
                Deleting Incorrect Images
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                If you accidentally add an image to the wrong category or add a poor-quality image:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Select the label containing the image in the left panel</li>
                <li>Find the image in the grid on the right</li>
                <li>Hover over the image - a red <strong>X</strong> button will appear</li>
                <li>Click the <strong>X</strong> button to delete the image</li>
                <li>The image is removed from both the database and AI training</li>
              </ol>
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
                <h4 className="font-semibold mb-2">Quantity Goals:</h4>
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
                  Images per label for optimal AI accuracy
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workflow Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li><strong>Search Google</strong> using "Real [product] vs Fake [product]" format</li>
                <li><strong>Download</strong> high-quality comparison images</li>
                <li><strong>Log in</strong> to the Brand Management Tool</li>
                <li><strong>Create labels</strong> if they don't exist</li>
                <li><strong>For side-by-side images:</strong> Use the Split Image Tool</li>
                <li><strong>For single images:</strong> Upload directly to the appropriate label</li>
                <li><strong>Review</strong> your uploads and delete any mistakes</li>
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
