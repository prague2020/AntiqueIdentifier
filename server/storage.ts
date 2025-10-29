import {
  users,
  antiques,
  antPrices,
  histAuctions,
  searchHistory,
  userInventory,
  listings,
  bids,
  transactions,
  type User,
  type UpsertUser,
  type Antique,
  type InsertAntique,
  type AntPrice,
  type InsertAntPrice,
  type HistAuction,
  type InsertHistAuction,
  type SearchHistory,
  type InsertSearchHistory,
  type AntiqueWithDetails,
  type UserInventory,
  type InsertUserInventory,
  type Listing,
  type InsertListing,
  type Bid,
  type InsertBid,
  type BidWithUser,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (Replit Auth required)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Antique operations
  getAntique(id: number): Promise<AntiqueWithDetails | undefined>;
  getAntiqueByCategory(category: string): Promise<Antique[]>;
  searchAntiquesByDescription(query: string): Promise<Antique[]>;
  createAntique(antique: InsertAntique): Promise<Antique>;
  
  // Price operations
  getAntiquePrice(antiqueId: number): Promise<AntPrice | undefined>;
  createAntiquePrice(price: InsertAntPrice): Promise<AntPrice>;
  
  // Auction history operations
  getAntiqueAuctions(antiqueId: number): Promise<HistAuction[]>;
  createAuctionHistory(auction: InsertHistAuction): Promise<HistAuction>;
  
  // Search history operations
  getUserSearchHistory(userId: string): Promise<SearchHistory[]>;
  createSearchHistory(search: InsertSearchHistory): Promise<SearchHistory>;
  
  // User inventory operations
  getUserInventory(userId: string): Promise<UserInventory[]>;
  getInventoryItem(id: number): Promise<UserInventory | undefined>;
  createInventoryItem(item: InsertUserInventory): Promise<UserInventory>;
  updateInventoryItem(id: number, updates: Partial<InsertUserInventory>): Promise<UserInventory>;
  deleteInventoryItem(id: number): Promise<void>;
  
  // Listing operations
  createListing(listingData: InsertListing): Promise<Listing>;
  getUserListings(userId: string): Promise<Listing[]>;
  getListing(id: number): Promise<Listing | undefined>;
  updateListing(id: number, updates: Partial<InsertListing>): Promise<Listing>;
  deleteListing(id: number): Promise<void>;
  getAllActiveListings(): Promise<Listing[]>;
  
  // Bid operations
  createBid(bidData: InsertBid): Promise<Bid>;
  getListingBids(listingId: number): Promise<BidWithUser[]>;
  updateListingCurrentBid(listingId: number, newBid: string): Promise<void>;
  getHighestBidForListing(listingId: number): Promise<Bid | null>;
  
  // Transaction operations
  createTransaction(data: InsertTransaction): Promise<Transaction>;
  updateListingStatus(listingId: number, status: string): Promise<void>;
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  getTransactionsBySeller(userId: string): Promise<Transaction[]>;
  getTransactionByListing(listingId: number): Promise<Transaction | undefined>;
  markReserveFeePaid(listingId: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Antique operations
  async getAntique(id: number): Promise<AntiqueWithDetails | undefined> {
    const [antique] = await db.select().from(antiques).where(eq(antiques.id, id));
    if (!antique) return undefined;

    const prices = await db.select().from(antPrices).where(eq(antPrices.antiqueId, id));
    const auctions = await db
      .select()
      .from(histAuctions)
      .where(eq(histAuctions.antiqueId, id))
      .orderBy(desc(histAuctions.saleDate));

    return {
      ...antique,
      prices,
      auctions,
    };
  }

  async getAntiqueByCategory(category: string): Promise<Antique[]> {
    return await db.select().from(antiques).where(eq(antiques.category, category));
  }

  async searchAntiquesByDescription(query: string): Promise<Antique[]> {
    // Simple search implementation - can be enhanced with full-text search
    return await db
      .select()
      .from(antiques)
      .where(eq(antiques.descr, query))
      .limit(10);
  }

  async createAntique(antiqueData: InsertAntique): Promise<Antique> {
    const [antique] = await db.insert(antiques).values(antiqueData).returning();
    return antique;
  }

  // Price operations
  async getAntiquePrice(antiqueId: number): Promise<AntPrice | undefined> {
    const [price] = await db.select().from(antPrices).where(eq(antPrices.antiqueId, antiqueId));
    return price;
  }

  async createAntiquePrice(priceData: InsertAntPrice): Promise<AntPrice> {
    const [price] = await db.insert(antPrices).values(priceData).returning();
    return price;
  }

  // Auction history operations
  async getAntiqueAuctions(antiqueId: number): Promise<HistAuction[]> {
    return await db
      .select()
      .from(histAuctions)
      .where(eq(histAuctions.antiqueId, antiqueId))
      .orderBy(desc(histAuctions.saleDate));
  }

  async createAuctionHistory(auctionData: InsertHistAuction): Promise<HistAuction> {
    const [auction] = await db.insert(histAuctions).values(auctionData).returning();
    return auction;
  }

  // Search history operations
  async getUserSearchHistory(userId: string): Promise<SearchHistory[]> {
    return await db
      .select()
      .from(searchHistory)
      .where(eq(searchHistory.userId, userId))
      .orderBy(desc(searchHistory.searchedAt))
      .limit(50);
  }

  async createSearchHistory(searchData: InsertSearchHistory): Promise<SearchHistory> {
    const [search] = await db.insert(searchHistory).values(searchData).returning();
    return search;
  }

  // User inventory operations
  async getUserInventory(userId: string): Promise<UserInventory[]> {
    return await db
      .select()
      .from(userInventory)
      .where(eq(userInventory.userId, userId))
      .orderBy(desc(userInventory.createdAt));
  }

  async getInventoryItem(id: number): Promise<UserInventory | undefined> {
    const [item] = await db
      .select()
      .from(userInventory)
      .where(eq(userInventory.id, id));
    return item;
  }

  async createInventoryItem(itemData: InsertUserInventory): Promise<UserInventory> {
    const [item] = await db.insert(userInventory).values(itemData).returning();
    return item;
  }

  async updateInventoryItem(id: number, updates: Partial<InsertUserInventory>): Promise<UserInventory> {
    const [item] = await db
      .update(userInventory)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(userInventory.id, id))
      .returning();
    return item;
  }

  async deleteInventoryItem(id: number): Promise<void> {
    await db.delete(userInventory).where(eq(userInventory.id, id));
  }

  // Listing operations
  async createListing(listingData: InsertListing): Promise<Listing> {
    const [listing] = await db.insert(listings).values(listingData).returning();
    return listing;
  }

  async getUserListings(userId: string): Promise<Listing[]> {
    return await db
      .select()
      .from(listings)
      .where(eq(listings.userId, userId))
      .orderBy(desc(listings.createdAt));
  }

  async getListing(id: number): Promise<Listing | undefined> {
    const [listing] = await db
      .select()
      .from(listings)
      .where(eq(listings.id, id));
    return listing;
  }

  async updateListing(id: number, updates: Partial<InsertListing>): Promise<Listing> {
    const [listing] = await db
      .update(listings)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(listings.id, id))
      .returning();
    return listing;
  }

  async deleteListing(id: number): Promise<void> {
    await db.delete(listings).where(eq(listings.id, id));
  }

  async getAllActiveListings(): Promise<Listing[]> {
    return await db
      .select()
      .from(listings)
      .where(eq(listings.status, 'active'))
      .orderBy(desc(listings.createdAt));
  }

  // Bid operations
  async createBid(bidData: InsertBid): Promise<Bid> {
    const [bid] = await db.insert(bids).values(bidData).returning();
    return bid;
  }

  async getListingBids(listingId: number): Promise<BidWithUser[]> {
    const bidsList = await db
      .select({
        id: bids.id,
        listingId: bids.listingId,
        userId: bids.userId,
        bidAmount: bids.bidAmount,
        createdAt: bids.createdAt,
        user: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        },
      })
      .from(bids)
      .leftJoin(users, eq(bids.userId, users.id))
      .where(eq(bids.listingId, listingId))
      .orderBy(desc(bids.createdAt));

    return bidsList.map(b => ({
      id: b.id,
      listingId: b.listingId,
      userId: b.userId,
      bidAmount: b.bidAmount,
      createdAt: b.createdAt,
      user: b.user as User,
    }));
  }

  async updateListingCurrentBid(listingId: number, newBid: string): Promise<void> {
    await db
      .update(listings)
      .set({ currentBid: newBid, updatedAt: new Date() })
      .where(eq(listings.id, listingId));
  }

  async getHighestBidForListing(listingId: number): Promise<Bid | null> {
    const [highestBid] = await db
      .select()
      .from(bids)
      .where(eq(bids.listingId, listingId))
      .orderBy(desc(bids.bidAmount))
      .limit(1);
    return highestBid || null;
  }

  // Transaction operations
  async createTransaction(data: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(data).returning();
    return transaction;
  }

  async updateListingStatus(listingId: number, status: string): Promise<void> {
    await db
      .update(listings)
      .set({ status, updatedAt: new Date() })
      .where(eq(listings.id, listingId));
  }

  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.buyerId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async getTransactionsBySeller(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.sellerId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async getTransactionByListing(listingId: number): Promise<Transaction | undefined> {
    const [transaction] = await db
      .select()
      .from(transactions)
      .where(eq(transactions.listingId, listingId));
    return transaction;
  }

  async markReserveFeePaid(listingId: number): Promise<void> {
    await db
      .update(listings)
      .set({ reserveFeePaid: true, updatedAt: new Date() })
      .where(eq(listings.id, listingId));
  }
}

export const storage = new DatabaseStorage();
