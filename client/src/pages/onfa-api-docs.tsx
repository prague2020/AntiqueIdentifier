import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Code, 
  FileCode, 
  Server, 
  Key,
  Shield,
  Zap,
  Database,
  Send,
  Download,
} from "lucide-react";
import { Link } from "wouter";

export default function ONFAApiDocs() {
  const endpoints = [
    {
      method: 'GET',
      path: '/api/onfa/listings',
      description: 'Fetch all active NFT listings from ONFA blockchain',
      params: [
        { name: 'collectionId', type: 'string', required: false, description: 'Filter by collection ID' },
        { name: 'sortBy', type: 'string', required: false, description: 'Sort order: newest, oldest, price_asc, price_desc' },
        { name: 'limit', type: 'number', required: false, description: 'Max results to return' },
        { name: 'offset', type: 'number', required: false, description: 'Pagination offset' },
      ],
      response: `[
  {
    "listingId": "list-001",
    "serialNumber": "ONFA-2024-001-A7B3",
    "nft": {
      "serialNumber": "ONFA-2024-001-A7B3",
      "name": "Genesis Dragon #001",
      "description": "The first dragon minted...",
      "imageUrl": "https://...",
      "collectionId": "col-001",
      "collectionName": "ONFA Genesis",
      "rarity": "Legendary",
      "createdAt": "2024-01-15T00:00:00Z",
      "metadata": { "power": 100 }
    },
    "sellerAddress": "0x...",
    "priceOFT": "5000",
    "listingType": "fixed",
    "status": "active",
    "createdAt": "2024-05-01T00:00:00Z"
  }
]`,
    },
    {
      method: 'GET',
      path: '/api/onfa/listings/:listingId',
      description: 'Get details of a specific listing',
      params: [
        { name: 'listingId', type: 'string', required: true, description: 'The unique listing identifier' },
      ],
      response: `{
  "listingId": "list-001",
  "serialNumber": "ONFA-2024-001-A7B3",
  "nft": { ... },
  "sellerAddress": "0x...",
  "priceOFT": "5000",
  "listingType": "fixed",
  "status": "active",
  "createdAt": "2024-05-01T00:00:00Z"
}`,
    },
    {
      method: 'GET',
      path: '/api/onfa/collections',
      description: 'Fetch all available NFT collections',
      params: [],
      response: `[
  {
    "id": "col-001",
    "name": "ONFA Genesis",
    "totalItems": 1000,
    "floorPrice": "500"
  }
]`,
    },
    {
      method: 'GET',
      path: '/api/onfa/nft/:serialNumber',
      description: 'Get NFT details by its unique serial number',
      params: [
        { name: 'serialNumber', type: 'string', required: true, description: 'The unique NFT serial number (e.g., ONFA-2024-001-A7B3)' },
      ],
      response: `{
  "serialNumber": "ONFA-2024-001-A7B3",
  "name": "Genesis Dragon #001",
  "description": "The first dragon minted...",
  "imageUrl": "https://...",
  "collectionId": "col-001",
  "collectionName": "ONFA Genesis",
  "rarity": "Legendary",
  "createdAt": "2024-01-15T00:00:00Z",
  "metadata": { "power": 100, "element": "fire" }
}`,
    },
    {
      method: 'POST',
      path: '/api/onfa/auth',
      description: 'Authenticate user with their ONFA Pass credentials',
      params: [
        { name: 'passId', type: 'string', required: true, description: 'The user ONFA Pass identifier' },
        { name: 'signature', type: 'string', required: true, description: 'Cryptographic signature for verification' },
      ],
      response: `{
  "passId": "pass-12345",
  "walletAddress": "0x1234...abcd",
  "displayName": "ONFA User 5678",
  "avatarUrl": "https://...",
  "verifiedAt": "2024-06-01T12:00:00Z"
}`,
    },
    {
      method: 'GET',
      path: '/api/onfa/assets/:passId',
      description: 'Get all NFTs owned by a user (identified by ONFA Pass ID)',
      params: [
        { name: 'passId', type: 'string', required: true, description: 'The user ONFA Pass identifier' },
      ],
      response: `[
  {
    "serialNumber": "ONFA-2024-002-C4D8",
    "nft": {
      "serialNumber": "ONFA-2024-002-C4D8",
      "name": "Crystal Phoenix #042",
      "description": "A rare phoenix artifact...",
      "imageUrl": "https://...",
      "collectionId": "col-001",
      "collectionName": "ONFA Genesis",
      "rarity": "Epic",
      "createdAt": "2024-02-20T00:00:00Z",
      "metadata": {}
    },
    "acquiredAt": "2024-03-15T00:00:00Z",
    "isListed": false,
    "listingId": null
  }
]`,
    },
    {
      method: 'POST',
      path: '/api/onfa/listings',
      description: 'Create a new listing to sell an NFT',
      params: [
        { name: 'passId', type: 'string', required: true, description: 'ONFA Pass ID of the seller' },
        { name: 'serialNumber', type: 'string', required: true, description: 'Serial number of the NFT to list' },
        { name: 'priceOFT', type: 'string', required: true, description: 'Price in OFT tokens' },
        { name: 'listingType', type: 'string', required: true, description: '"fixed" or "auction"' },
        { name: 'auctionDurationHours', type: 'number', required: false, description: 'Duration in hours (for auctions)' },
      ],
      response: `{
  "listingId": "list-new-12345",
  "serialNumber": "ONFA-2024-002-C4D8",
  "nft": { ... },
  "sellerAddress": "0x...",
  "priceOFT": "1500",
  "listingType": "fixed",
  "status": "active",
  "createdAt": "2024-06-01T15:30:00Z"
}`,
    },
    {
      method: 'DELETE',
      path: '/api/onfa/listings/:listingId',
      description: 'Cancel/end an active listing',
      params: [
        { name: 'listingId', type: 'string', required: true, description: 'The listing ID to cancel' },
        { name: 'passId', type: 'string', required: true, description: 'ONFA Pass ID (in request body)' },
      ],
      response: `{
  "success": true
}`,
    },
    {
      method: 'POST',
      path: '/api/onfa/listings/:listingId/buy',
      description: 'Purchase an NFT at fixed price',
      params: [
        { name: 'listingId', type: 'string', required: true, description: 'The listing ID to purchase' },
        { name: 'buyerAddress', type: 'string', required: true, description: 'Wallet address of the buyer' },
      ],
      response: `{
  "success": true,
  "transactionId": "tx-98765"
}`,
    },
    {
      method: 'POST',
      path: '/api/onfa/listings/:listingId/bid',
      description: 'Place a bid on an auction listing',
      params: [
        { name: 'listingId', type: 'string', required: true, description: 'The auction listing ID' },
        { name: 'bidderAddress', type: 'string', required: true, description: 'Wallet address of the bidder' },
        { name: 'bidAmountOFT', type: 'string', required: true, description: 'Bid amount in OFT tokens' },
      ],
      response: `{
  "success": true,
  "currentHighestBid": "2750"
}`,
    },
  ];

  const dataModels = [
    {
      name: 'ONFANft',
      description: 'Represents an NFT on the ONFA blockchain',
      fields: [
        { name: 'serialNumber', type: 'string', description: 'Unique identifier (e.g., ONFA-2024-001-A7B3)' },
        { name: 'name', type: 'string', description: 'Display name of the NFT' },
        { name: 'description', type: 'string', description: 'Detailed description' },
        { name: 'imageUrl', type: 'string', description: 'URL to the NFT image' },
        { name: 'collectionId', type: 'string', description: 'Parent collection identifier' },
        { name: 'collectionName', type: 'string', description: 'Parent collection name' },
        { name: 'rarity', type: 'enum', description: 'Common | Uncommon | Rare | Epic | Legendary' },
        { name: 'createdAt', type: 'ISO8601', description: 'Minting timestamp' },
        { name: 'metadata', type: 'object', description: 'Custom attributes and properties' },
      ],
    },
    {
      name: 'ONFAListing',
      description: 'A marketplace listing for an NFT',
      fields: [
        { name: 'listingId', type: 'string', description: 'Unique listing identifier' },
        { name: 'serialNumber', type: 'string', description: 'NFT serial number being sold' },
        { name: 'nft', type: 'ONFANft', description: 'Full NFT object' },
        { name: 'sellerAddress', type: 'string', description: 'Seller wallet address' },
        { name: 'priceOFT', type: 'string', description: 'Listed price in OFT tokens' },
        { name: 'listingType', type: 'enum', description: 'fixed | auction' },
        { name: 'auctionEndTime', type: 'ISO8601?', description: 'End time for auctions' },
        { name: 'highestBid', type: 'string?', description: 'Current highest bid (auctions)' },
        { name: 'highestBidder', type: 'string?', description: 'Address of highest bidder' },
        { name: 'status', type: 'enum', description: 'active | sold | cancelled | expired' },
        { name: 'createdAt', type: 'ISO8601', description: 'Listing creation timestamp' },
      ],
    },
    {
      name: 'ONFAUserAsset',
      description: 'An NFT owned by a user',
      fields: [
        { name: 'serialNumber', type: 'string', description: 'NFT serial number' },
        { name: 'nft', type: 'ONFANft', description: 'Full NFT object' },
        { name: 'acquiredAt', type: 'ISO8601', description: 'When user acquired this NFT' },
        { name: 'isListed', type: 'boolean', description: 'Whether currently listed for sale' },
        { name: 'listingId', type: 'string?', description: 'Active listing ID if listed' },
      ],
    },
    {
      name: 'ONFAPassUser',
      description: 'Authenticated ONFA Pass user',
      fields: [
        { name: 'passId', type: 'string', description: 'ONFA Pass identifier' },
        { name: 'walletAddress', type: 'string', description: 'Blockchain wallet address' },
        { name: 'displayName', type: 'string', description: 'User display name' },
        { name: 'avatarUrl', type: 'string?', description: 'Profile image URL' },
        { name: 'verifiedAt', type: 'ISO8601', description: 'When pass was verified' },
      ],
    },
  ];

  const getMethodBadge = (method: string) => {
    switch (method) {
      case 'GET':
        return <Badge className="bg-green-600 text-white">GET</Badge>;
      case 'POST':
        return <Badge className="bg-blue-600 text-white">POST</Badge>;
      case 'DELETE':
        return <Badge className="bg-red-600 text-white">DELETE</Badge>;
      case 'PUT':
        return <Badge className="bg-yellow-600 text-white">PUT</Badge>;
      default:
        return <Badge>{method}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/holdings">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <FileCode className="h-7 w-7 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">ONFA API Documentation</h1>
              <p className="text-sm text-muted-foreground">Integration Guide for ONFA Blockchain</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-green-600" />
              Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p className="text-base">
              This document outlines the API endpoints required for integration between the Metti Art NFT Marketplace 
              and the ONFA blockchain. The ONFA team should implement these endpoints to enable seamless NFT trading.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-muted rounded-lg">
                <Server className="h-8 w-8 mb-2 text-blue-600" />
                <h3 className="font-semibold mb-1">Base URL</h3>
                <code className="text-sm">https://api.onfa.io/v1</code>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <Shield className="h-8 w-8 mb-2 text-green-600" />
                <h3 className="font-semibold mb-1">Authentication</h3>
                <p className="text-sm text-muted-foreground">ONFA Pass + Signature</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <Database className="h-8 w-8 mb-2 text-purple-600" />
                <h3 className="font-semibold mb-1">Format</h3>
                <p className="text-sm text-muted-foreground">JSON REST API</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="endpoints" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="endpoints" data-testid="tab-endpoints">
              <Send className="h-4 w-4 mr-2" />
              API Endpoints
            </TabsTrigger>
            <TabsTrigger value="models" data-testid="tab-models">
              <Database className="h-4 w-4 mr-2" />
              Data Models
            </TabsTrigger>
          </TabsList>

          <TabsContent value="endpoints" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Authentication
                </CardTitle>
                <CardDescription>
                  All write operations require ONFA Pass authentication. Include the Pass ID in request headers or body.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
{`Headers:
  X-ONFA-Pass: <pass_id>
  X-ONFA-Signature: <cryptographic_signature>

Or in request body:
  {
    "passId": "<pass_id>",
    "signature": "<cryptographic_signature>"
  }`}
                </pre>
              </CardContent>
            </Card>

            {endpoints.map((endpoint, index) => (
              <Card key={index} id={`endpoint-${index}`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 flex-wrap">
                    {getMethodBadge(endpoint.method)}
                    <code className="font-mono text-base">{endpoint.path}</code>
                  </CardTitle>
                  <CardDescription>{endpoint.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {endpoint.params.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Code className="h-4 w-4" />
                        Parameters
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 pr-4">Name</th>
                              <th className="text-left py-2 pr-4">Type</th>
                              <th className="text-left py-2 pr-4">Required</th>
                              <th className="text-left py-2">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {endpoint.params.map((param, pIndex) => (
                              <tr key={pIndex} className="border-b border-muted">
                                <td className="py-2 pr-4 font-mono">{param.name}</td>
                                <td className="py-2 pr-4 text-muted-foreground">{param.type}</td>
                                <td className="py-2 pr-4">
                                  {param.required ? (
                                    <Badge variant="outline" className="text-red-600 border-red-600">Required</Badge>
                                  ) : (
                                    <Badge variant="outline">Optional</Badge>
                                  )}
                                </td>
                                <td className="py-2 text-muted-foreground">{param.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Response
                    </h4>
                    <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
                      {endpoint.response}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="models" className="space-y-6">
            {dataModels.map((model, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="font-mono">{model.name}</CardTitle>
                  <CardDescription>{model.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 pr-4">Field</th>
                          <th className="text-left py-2 pr-4">Type</th>
                          <th className="text-left py-2">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {model.fields.map((field, fIndex) => (
                          <tr key={fIndex} className="border-b border-muted">
                            <td className="py-2 pr-4 font-mono">{field.name}</td>
                            <td className="py-2 pr-4">
                              <Badge variant="outline">{field.type}</Badge>
                            </td>
                            <td className="py-2 text-muted-foreground">{field.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Integration Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-base">
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold mb-2">Serial Number Format</h4>
              <p className="text-muted-foreground">
                All NFTs are identified by unique serial numbers in the format: <code>ONFA-YYYY-NNN-XXXX</code> 
                where YYYY is the year, NNN is a sequence number, and XXXX is an alphanumeric suffix.
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <h4 className="font-semibold mb-2">OFT Token Pricing</h4>
              <p className="text-muted-foreground">
                All prices are denominated in OFT tokens. Prices should be returned as strings to preserve precision.
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <h4 className="font-semibold mb-2">Auction Mechanics</h4>
              <p className="text-muted-foreground">
                Auctions have a defined end time. Bids must exceed the current highest bid. 
                When an auction ends, the highest bidder wins and the NFT is transferred automatically.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
              <h4 className="font-semibold mb-2">Error Handling</h4>
              <p className="text-muted-foreground">
                Return appropriate HTTP status codes (400 for bad requests, 401 for auth failures, 404 for not found, 500 for server errors) 
                with a JSON body containing a "message" field describing the error.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
