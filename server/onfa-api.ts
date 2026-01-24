/**
 * ONFA Blockchain API Integration Layer
 * 
 * This service handles all communication with the ONFA blockchain for NFT operations.
 * Currently uses mock data - replace with actual ONFA API calls when available.
 * 
 * ONFA API Base URL: process.env.ONFA_API_URL (to be configured)
 */

export interface ONFANft {
  serialNumber: string;
  name: string;
  description: string;
  imageUrl: string;
  collectionId: string;
  collectionName: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  createdAt: string;
  metadata: Record<string, any>;
}

export interface ONFAListing {
  listingId: string;
  serialNumber: string;
  nft: ONFANft;
  sellerAddress: string;
  priceOFT: string;
  listingType: 'fixed' | 'auction';
  auctionEndTime?: string;
  highestBid?: string;
  highestBidder?: string;
  status: 'active' | 'sold' | 'cancelled' | 'expired';
  createdAt: string;
}

export interface ONFAUserAsset {
  serialNumber: string;
  nft: ONFANft;
  acquiredAt: string;
  isListed: boolean;
  listingId?: string;
}

export interface ONFAPassUser {
  passId: string;
  walletAddress: string;
  displayName: string;
  avatarUrl?: string;
  verifiedAt: string;
}

export interface CreateListingRequest {
  serialNumber: string;
  priceOFT: string;
  listingType: 'fixed' | 'auction';
  auctionDurationHours?: number;
}

export interface BuyNFTRequest {
  listingId: string;
  buyerAddress: string;
}

export interface PlaceBidRequest {
  listingId: string;
  bidderAddress: string;
  bidAmountOFT: string;
}

// Mock data for development - will be replaced with actual ONFA API calls
const mockCollections = [
  { id: 'col-001', name: 'ONFA Genesis', totalItems: 1000, floorPrice: '500' },
  { id: 'col-002', name: 'Digital Artifacts', totalItems: 500, floorPrice: '250' },
  { id: 'col-003', name: 'Rare Antiques Collection', totalItems: 200, floorPrice: '1000' },
  { id: 'col-004', name: 'Modern Masters', totalItems: 150, floorPrice: '750' },
];

const mockNFTs: ONFANft[] = [
  {
    serialNumber: 'ONFA-2024-001-A7B3',
    name: 'Genesis Dragon #001',
    description: 'The first dragon minted in the ONFA Genesis collection',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    collectionId: 'col-001',
    collectionName: 'ONFA Genesis',
    rarity: 'Legendary',
    createdAt: '2024-01-15T00:00:00Z',
    metadata: { power: 100, element: 'fire' },
  },
  {
    serialNumber: 'ONFA-2024-002-C4D8',
    name: 'Crystal Phoenix #042',
    description: 'A rare phoenix artifact with crystalline properties',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400',
    collectionId: 'col-001',
    collectionName: 'ONFA Genesis',
    rarity: 'Epic',
    createdAt: '2024-02-20T00:00:00Z',
    metadata: { power: 85, element: 'ice' },
  },
  {
    serialNumber: 'ONFA-2024-003-E5F2',
    name: 'Ancient Vase #128',
    description: 'Ming Dynasty replica digitized as NFT',
    imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400',
    collectionId: 'col-003',
    collectionName: 'Rare Antiques Collection',
    rarity: 'Rare',
    createdAt: '2024-03-10T00:00:00Z',
    metadata: { era: 'Ming Dynasty', material: 'porcelain' },
  },
  {
    serialNumber: 'ONFA-2024-004-G6H9',
    name: 'Digital Sculpture #055',
    description: 'Modern art piece by renowned digital artist',
    imageUrl: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=400',
    collectionId: 'col-004',
    collectionName: 'Modern Masters',
    rarity: 'Uncommon',
    createdAt: '2024-04-05T00:00:00Z',
    metadata: { artist: 'DigiMaster', style: 'abstract' },
  },
  {
    serialNumber: 'ONFA-2024-005-I7J1',
    name: 'Artifact Fragment #201',
    description: 'Rare fragment from an ancient civilization',
    imageUrl: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=400',
    collectionId: 'col-002',
    collectionName: 'Digital Artifacts',
    rarity: 'Common',
    createdAt: '2024-04-20T00:00:00Z',
    metadata: { origin: 'unknown', age: '3000 years' },
  },
];

// In-memory storage for mock listings and user assets
let mockListings: ONFAListing[] = [
  {
    listingId: 'list-001',
    serialNumber: 'ONFA-2024-001-A7B3',
    nft: mockNFTs[0],
    sellerAddress: '0xMOCK_SELLER_001',
    priceOFT: '5000',
    listingType: 'fixed',
    status: 'active',
    createdAt: '2024-05-01T00:00:00Z',
  },
  {
    listingId: 'list-002',
    serialNumber: 'ONFA-2024-003-E5F2',
    nft: mockNFTs[2],
    sellerAddress: '0xMOCK_SELLER_002',
    priceOFT: '2500',
    listingType: 'auction',
    auctionEndTime: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    highestBid: '2600',
    highestBidder: '0xMOCK_BIDDER_001',
    status: 'active',
    createdAt: '2024-05-10T00:00:00Z',
  },
];

// Mock user assets (keyed by ONFA pass ID)
const mockUserAssets: Record<string, ONFAUserAsset[]> = {
  'demo-pass-001': [
    {
      serialNumber: 'ONFA-2024-002-C4D8',
      nft: mockNFTs[1],
      acquiredAt: '2024-03-15T00:00:00Z',
      isListed: false,
    },
    {
      serialNumber: 'ONFA-2024-004-G6H9',
      nft: mockNFTs[3],
      acquiredAt: '2024-04-10T00:00:00Z',
      isListed: false,
    },
  ],
};

/**
 * ONFA API Service
 * All methods are designed to be replaced with actual ONFA blockchain API calls
 */
export class ONFAApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.ONFA_API_URL || 'https://api.onfa.io/v1';
  }

  /**
   * GET /listings - Fetch all active NFT listings from ONFA
   */
  async getForSaleList(options?: {
    collectionId?: string;
    sortBy?: string;
    limit?: number;
    offset?: number;
  }): Promise<ONFAListing[]> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/listings?${new URLSearchParams(options)}`);
    // return response.json();
    
    let listings = mockListings.filter(l => l.status === 'active');
    
    if (options?.collectionId) {
      listings = listings.filter(l => l.nft.collectionId === options.collectionId);
    }
    
    if (options?.sortBy === 'price_asc') {
      listings.sort((a, b) => parseFloat(a.priceOFT) - parseFloat(b.priceOFT));
    } else if (options?.sortBy === 'price_desc') {
      listings.sort((a, b) => parseFloat(b.priceOFT) - parseFloat(a.priceOFT));
    } else if (options?.sortBy === 'newest') {
      listings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    
    return listings;
  }

  /**
   * GET /listings/:id - Get a specific listing
   */
  async getListing(listingId: string): Promise<ONFAListing | null> {
    // TODO: Replace with actual ONFA API call
    return mockListings.find(l => l.listingId === listingId) || null;
  }

  /**
   * GET /collections - Fetch all NFT collections
   */
  async getCollections(): Promise<typeof mockCollections> {
    // TODO: Replace with actual ONFA API call
    return mockCollections;
  }

  /**
   * POST /auth/onfa-pass - Authenticate user with ONFA Pass
   */
  async authenticateWithONFAPass(passCredentials: {
    passId: string;
    signature: string;
  }): Promise<ONFAPassUser | null> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/auth/onfa-pass`, {
    //   method: 'POST',
    //   body: JSON.stringify(passCredentials),
    // });
    // return response.json();
    
    // Mock authentication
    if (passCredentials.passId) {
      return {
        passId: passCredentials.passId,
        walletAddress: `0x${passCredentials.passId.slice(0, 40)}`,
        displayName: `ONFA User ${passCredentials.passId.slice(-4)}`,
        verifiedAt: new Date().toISOString(),
      };
    }
    return null;
  }

  /**
   * GET /users/:passId/assets - Get user's owned NFTs by ONFA Pass ID
   */
  async getUserAssets(passId: string): Promise<ONFAUserAsset[]> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/users/${passId}/assets`);
    // return response.json();
    
    return mockUserAssets[passId] || [];
  }

  /**
   * POST /listings - Create a new listing for an NFT
   */
  async createListing(
    passId: string,
    request: CreateListingRequest
  ): Promise<ONFAListing> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/listings`, {
    //   method: 'POST',
    //   headers: { 'X-ONFA-Pass': passId },
    //   body: JSON.stringify(request),
    // });
    // return response.json();
    
    const userAssets = mockUserAssets[passId] || [];
    const asset = userAssets.find(a => a.serialNumber === request.serialNumber);
    
    if (!asset) {
      throw new Error('NFT not found in user assets');
    }
    
    const newListing: ONFAListing = {
      listingId: `list-${Date.now()}`,
      serialNumber: request.serialNumber,
      nft: asset.nft,
      sellerAddress: `0x${passId.slice(0, 40)}`,
      priceOFT: request.priceOFT,
      listingType: request.listingType,
      auctionEndTime: request.listingType === 'auction' 
        ? new Date(Date.now() + (request.auctionDurationHours || 24) * 60 * 60 * 1000).toISOString()
        : undefined,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    
    mockListings.push(newListing);
    asset.isListed = true;
    asset.listingId = newListing.listingId;
    
    return newListing;
  }

  /**
   * DELETE /listings/:id - Cancel/end a listing
   */
  async cancelListing(passId: string, listingId: string): Promise<boolean> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/listings/${listingId}`, {
    //   method: 'DELETE',
    //   headers: { 'X-ONFA-Pass': passId },
    // });
    // return response.ok;
    
    const listing = mockListings.find(l => l.listingId === listingId);
    if (listing && listing.sellerAddress.includes(passId.slice(0, 10))) {
      listing.status = 'cancelled';
      
      const userAssets = mockUserAssets[passId] || [];
      const asset = userAssets.find(a => a.serialNumber === listing.serialNumber);
      if (asset) {
        asset.isListed = false;
        asset.listingId = undefined;
      }
      return true;
    }
    return false;
  }

  /**
   * POST /listings/:id/buy - Buy an NFT at fixed price
   */
  async buyNFT(request: BuyNFTRequest): Promise<{ success: boolean; transactionId?: string }> {
    // TODO: Replace with actual ONFA API call
    // const response = await fetch(`${this.baseUrl}/listings/${request.listingId}/buy`, {
    //   method: 'POST',
    //   body: JSON.stringify({ buyerAddress: request.buyerAddress }),
    // });
    // return response.json();
    
    const listing = mockListings.find(l => l.listingId === request.listingId);
    if (listing && listing.status === 'active' && listing.listingType === 'fixed') {
      listing.status = 'sold';
      return {
        success: true,
        transactionId: `tx-${Date.now()}`,
      };
    }
    return { success: false };
  }

  /**
   * POST /listings/:id/bid - Place a bid on an auction
   */
  async placeBid(request: PlaceBidRequest): Promise<{ success: boolean; currentHighestBid?: string }> {
    // TODO: Replace with actual ONFA API call
    
    const listing = mockListings.find(l => l.listingId === request.listingId);
    if (
      listing &&
      listing.status === 'active' &&
      listing.listingType === 'auction' &&
      parseFloat(request.bidAmountOFT) > parseFloat(listing.highestBid || listing.priceOFT)
    ) {
      listing.highestBid = request.bidAmountOFT;
      listing.highestBidder = request.bidderAddress;
      return {
        success: true,
        currentHighestBid: request.bidAmountOFT,
      };
    }
    return { success: false };
  }

  /**
   * GET /nfts/:serialNumber - Get NFT details by serial number
   */
  async getNFTBySerial(serialNumber: string): Promise<ONFANft | null> {
    // TODO: Replace with actual ONFA API call
    return mockNFTs.find(n => n.serialNumber === serialNumber) || null;
  }
}

// Export singleton instance
export const onfaApi = new ONFAApiService();
