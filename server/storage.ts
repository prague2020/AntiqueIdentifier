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
  messages,
  adminSettings,
  posSales,
  payouts,
  watchlist,
  notifications,
  reviews,
  offers,
  savedSearches,
  listingViews,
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
  type Message,
  type InsertMessage,
  type MessageWithDetails,
  type ConversationPreview,
  type AdminSetting,
  type InsertAdminSetting,
  type PosSale,
  type InsertPosSale,
  type PosStats,
  type Payout,
  type InsertPayout,
  type Watchlist,
  type InsertWatchlist,
  type ListingWithDetails,
  type Notification,
  type InsertNotification,
  type Review,
  type InsertReview,
  type Offer,
  type InsertOffer,
  type SavedSearch,
  type InsertSavedSearch,
  type ListingView,
  type InsertListingView,
} from "@shared/schema";
import { db, pool } from "./db";
import { eq, desc, and, or, sql, ilike, gte, lte, gt, count, asc } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import session from "express-session";
import connectPg from "connect-pg-simple";
import type { InsertUser } from "@shared/schema";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // Session store for authentication
  sessionStore: session.Store;
  
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(userId: string, updates: { profileImageUrl?: string; firstName?: string; lastName?: string; email?: string }): Promise<User>;
  setPasswordResetToken(email: string, token: string, expires: Date): Promise<boolean>;
  resetPasswordByToken(token: string, hashedPassword: string): Promise<boolean>;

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
  
  // Message operations
  createMessage(data: InsertMessage): Promise<Message>;
  getConversations(userId: string): Promise<ConversationPreview[]>;
  getConversationMessages(userId: string, partnerId: string): Promise<MessageWithDetails[]>;
  getListingMessages(userId: string, listingId: number): Promise<MessageWithDetails[]>;
  getUnreadCount(userId: string): Promise<number>;
  markMessageRead(messageId: number, userId: string): Promise<Message | undefined>;
  markConversationRead(userId: string, partnerId: string): Promise<void>;
  
  // Admin settings operations
  getAdminSettings(): Promise<AdminSetting[]>;
  getAdminSetting(key: string): Promise<AdminSetting | undefined>;
  upsertAdminSetting(key: string, value: string, description?: string): Promise<AdminSetting>;
  initializeDefaultSettings(): Promise<void>;
  
  // POS operations
  createPosSale(data: InsertPosSale): Promise<PosSale>;
  getDealerPosSales(dealerId: string, limit?: number): Promise<PosSale[]>;
  getPosSaleById(id: number, dealerId: string): Promise<PosSale | undefined>;
  getDealerPosSalesStats(dealerId: string): Promise<PosStats>;
  
  // Stripe Connect operations
  updateUserStripeConnect(userId: string, stripeAccountId: string, onboardingComplete: boolean, payoutsEnabled: boolean): Promise<void>;
  
  // Payout operations
  createPayout(data: InsertPayout): Promise<Payout>;
  getSellerPayouts(sellerId: string): Promise<Payout[]>;
  updatePayoutStatus(payoutId: number, status: string, stripeTransferId?: string, failureReason?: string, completedAt?: Date): Promise<void>;
  getPendingPayouts(sellerId?: string): Promise<Payout[]>;
  
  // Search and filter operations
  searchListings(params: {
    query?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    listingType?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
    userId?: string;
  }): Promise<{ listings: ListingWithDetails[]; total: number }>;
  
  // Featured listing operations
  getFeaturedListings(limit?: number): Promise<ListingWithDetails[]>;
  setListingFeatured(listingId: number, featured: boolean, featuredUntil?: Date): Promise<void>;
  
  // Watchlist operations
  addToWatchlist(userId: string, listingId: number): Promise<Watchlist>;
  removeFromWatchlist(userId: string, listingId: number): Promise<void>;
  getUserWatchlist(userId: string): Promise<ListingWithDetails[]>;
  checkWatchlist(userId: string, listingId: number): Promise<boolean>;
  getWatchlistCount(listingId: number): Promise<number>;
  
  // Notification operations
  createNotification(data: InsertNotification): Promise<Notification>;
  getUserNotifications(userId: string, limit?: number): Promise<Notification[]>;
  getUnreadNotificationCount(userId: string): Promise<number>;
  markNotificationRead(notificationId: number, userId: string): Promise<void>;
  markAllNotificationsRead(userId: string): Promise<void>;
  deleteNotification(notificationId: number, userId: string): Promise<void>;
  
  // Review operations  
  createReview(data: InsertReview): Promise<Review>;
  getListingReviews(listingId: number): Promise<Review[]>;
  getSellerReviews(sellerId: string): Promise<Review[]>;
  getSellerAverageRating(sellerId: string): Promise<number>;
  updateReviewSellerResponse(reviewId: number, response: string): Promise<void>;
  
  // Offer operations
  createOffer(data: InsertOffer): Promise<Offer>;
  getListingOffers(listingId: number): Promise<Offer[]>;
  getReceivedOffers(sellerId: string): Promise<Offer[]>;
  getSentOffers(buyerId: string): Promise<Offer[]>;
  updateOfferStatus(offerId: number, status: string): Promise<void>;
  
  // Saved search operations
  createSavedSearch(data: InsertSavedSearch): Promise<SavedSearch>;
  getUserSavedSearches(userId: string): Promise<SavedSearch[]>;
  deleteSavedSearch(searchId: number, userId: string): Promise<void>;
  updateSavedSearchAlert(searchId: number, lastAlertSent: Date): Promise<void>;
  
  // Analytics operations
  recordListingView(data: InsertListingView): Promise<void>;
  getListingViewCount(listingId: number): Promise<number>;
  getListingUniqueViewCount(listingId: number): Promise<number>;

  // Account deletion
  deleteUser(userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    // Use existing sessions table from previous setup
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      tableName: 'sessions',
      createTableIfMissing: false 
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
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

  async updateUser(userId: string, updates: { profileImageUrl?: string; firstName?: string; lastName?: string; email?: string }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async setPasswordResetToken(email: string, token: string, expires: Date): Promise<boolean> {
    const result = await db
      .update(users)
      .set({ resetPasswordToken: token, resetPasswordExpires: expires, updatedAt: new Date() })
      .where(eq(users.email, email))
      .returning();
    return result.length > 0;
  }

  async resetPasswordByToken(token: string, hashedPassword: string): Promise<boolean> {
    const [user] = await db.select().from(users).where(eq(users.resetPasswordToken, token));
    if (!user || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      return false;
    }
    await db
      .update(users)
      .set({ password: hashedPassword, resetPasswordToken: null, resetPasswordExpires: null, updatedAt: new Date() })
      .where(eq(users.id, user.id));
    return true;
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

  // Message operations
  async createMessage(data: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(data).returning();
    return message;
  }

  async getConversations(userId: string): Promise<ConversationPreview[]> {
    // Get all messages involving the user
    const userMessages = await db
      .select({
        id: messages.id,
        senderId: messages.senderId,
        recipientId: messages.recipientId,
        content: messages.content,
        isRead: messages.isRead,
        createdAt: messages.createdAt,
        listingId: messages.listingId,
        senderFirstName: users.firstName,
        senderLastName: users.lastName,
        senderProfileImage: users.profileImageUrl,
        listingName: listings.itemName,
      })
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .leftJoin(listings, eq(messages.listingId, listings.id))
      .where(or(eq(messages.senderId, userId), eq(messages.recipientId, userId)))
      .orderBy(desc(messages.createdAt));

    // Group by conversation partner
    const conversationMap = new Map<string, {
      partnerId: string;
      lastMessage: string;
      lastMessageTime: Date;
      listingId: number | null;
      listingName: string | null;
      messages: typeof userMessages;
    }>();

    for (const msg of userMessages) {
      const partnerId = msg.senderId === userId ? msg.recipientId : msg.senderId;
      
      if (!conversationMap.has(partnerId)) {
        conversationMap.set(partnerId, {
          partnerId,
          lastMessage: msg.content,
          lastMessageTime: msg.createdAt!,
          listingId: msg.listingId,
          listingName: msg.listingName,
          messages: [msg],
        });
      } else {
        conversationMap.get(partnerId)!.messages.push(msg);
      }
    }

    // Build conversation previews with partner info and unread counts
    const conversations: ConversationPreview[] = [];
    
    for (const [partnerId, conv] of conversationMap) {
      // Get partner user info
      const [partner] = await db
        .select({
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        })
        .from(users)
        .where(eq(users.id, partnerId));

      if (!partner) continue;

      // Count unread messages from this partner
      const unreadCount = conv.messages.filter(
        m => m.recipientId === userId && m.isRead === false
      ).length;

      conversations.push({
        partnerId: partner.id,
        partnerName: `${partner.firstName || ''} ${partner.lastName || ''}`.trim() || partner.id,
        partnerImage: partner.profileImageUrl,
        lastMessage: conv.lastMessage,
        lastMessageTime: conv.lastMessageTime,
        unreadCount,
        listingId: conv.listingId,
        listingName: conv.listingName,
      });
    }

    // Sort by lastMessageTime desc
    conversations.sort((a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime());

    return conversations;
  }

  async getConversationMessages(userId: string, partnerId: string): Promise<MessageWithDetails[]> {
    const messagesData = await db
      .select({
        id: messages.id,
        senderId: messages.senderId,
        recipientId: messages.recipientId,
        content: messages.content,
        isRead: messages.isRead,
        createdAt: messages.createdAt,
        listingId: messages.listingId,
        sender: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        },
        listing: {
          id: listings.id,
          itemName: listings.itemName,
          imageUrl: listings.imageUrl,
        },
      })
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .leftJoin(listings, eq(messages.listingId, listings.id))
      .where(
        or(
          and(eq(messages.senderId, userId), eq(messages.recipientId, partnerId)),
          and(eq(messages.senderId, partnerId), eq(messages.recipientId, userId))
        )
      )
      .orderBy(messages.createdAt);

    // Mark messages from partner to user as read
    await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.senderId, partnerId),
          eq(messages.recipientId, userId),
          eq(messages.isRead, false)
        )
      );

    // Get recipient info for each message
    const result: MessageWithDetails[] = [];
    for (const msg of messagesData) {
      const [recipient] = await db
        .select({
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        })
        .from(users)
        .where(eq(users.id, msg.recipientId));

      result.push({
        id: msg.id,
        senderId: msg.senderId,
        recipientId: msg.recipientId,
        content: msg.content,
        isRead: msg.isRead!,
        createdAt: msg.createdAt!,
        listingId: msg.listingId,
        sender: msg.sender as User,
        recipient: recipient as User,
        listing: msg.listing.id ? {
          id: msg.listing.id,
          itemName: msg.listing.itemName!,
          imageUrl: msg.listing.imageUrl,
        } as Listing : undefined,
      });
    }

    return result;
  }

  async getListingMessages(userId: string, listingId: number): Promise<MessageWithDetails[]> {
    const messagesData = await db
      .select({
        id: messages.id,
        senderId: messages.senderId,
        recipientId: messages.recipientId,
        content: messages.content,
        isRead: messages.isRead,
        createdAt: messages.createdAt,
        listingId: messages.listingId,
        sender: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        },
        listing: {
          id: listings.id,
          itemName: listings.itemName,
          imageUrl: listings.imageUrl,
        },
      })
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .leftJoin(listings, eq(messages.listingId, listings.id))
      .where(
        and(
          eq(messages.listingId, listingId),
          or(
            eq(messages.senderId, userId),
            eq(messages.recipientId, userId)
          )
        )
      )
      .orderBy(messages.createdAt);

    // Get recipient info for each message
    const result: MessageWithDetails[] = [];
    for (const msg of messagesData) {
      const [recipient] = await db
        .select({
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          email: users.email,
          profileImageUrl: users.profileImageUrl,
        })
        .from(users)
        .where(eq(users.id, msg.recipientId));

      result.push({
        id: msg.id,
        senderId: msg.senderId,
        recipientId: msg.recipientId,
        content: msg.content,
        isRead: msg.isRead!,
        createdAt: msg.createdAt!,
        listingId: msg.listingId,
        sender: msg.sender as User,
        recipient: recipient as User,
        listing: msg.listing.id ? {
          id: msg.listing.id,
          itemName: msg.listing.itemName!,
          imageUrl: msg.listing.imageUrl,
        } as Listing : undefined,
      });
    }

    return result;
  }

  async getUnreadCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(messages)
      .where(
        and(
          eq(messages.recipientId, userId),
          eq(messages.isRead, false)
        )
      );

    return result?.count || 0;
  }

  async markMessageRead(messageId: number, userId: string): Promise<Message | undefined> {
    const [message] = await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.id, messageId),
          eq(messages.recipientId, userId)
        )
      )
      .returning();

    return message;
  }

  async markConversationRead(userId: string, partnerId: string): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.senderId, partnerId),
          eq(messages.recipientId, userId),
          eq(messages.isRead, false)
        )
      );
  }

  // Admin settings operations
  async getAdminSettings(): Promise<AdminSetting[]> {
    return await db.select().from(adminSettings);
  }

  async getAdminSetting(key: string): Promise<AdminSetting | undefined> {
    const [setting] = await db
      .select()
      .from(adminSettings)
      .where(eq(adminSettings.settingKey, key));
    return setting;
  }

  async upsertAdminSetting(key: string, value: string, description?: string): Promise<AdminSetting> {
    const [setting] = await db
      .insert(adminSettings)
      .values({
        settingKey: key,
        settingValue: value,
        description,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: adminSettings.settingKey,
        set: {
          settingValue: value,
          ...(description !== undefined ? { description } : {}),
          updatedAt: new Date(),
        },
      })
      .returning();
    return setting;
  }

  async initializeDefaultSettings(): Promise<void> {
    const defaultSettings = [
      {
        key: 'fixed_price_commission',
        value: '2.5',
        description: 'Commission rate for fixed-price sales (%)',
      },
      {
        key: 'auction_commission',
        value: '10',
        description: 'Commission rate for auction sales (%)',
      },
      {
        key: 'reserve_fee',
        value: '50',
        description: 'Reserve fee for auctions when reserve equals market price ($)',
      },
    ];

    for (const setting of defaultSettings) {
      const existing = await this.getAdminSetting(setting.key);
      if (!existing) {
        await this.upsertAdminSetting(setting.key, setting.value, setting.description);
      }
    }
  }

  // POS operations
  async createPosSale(data: InsertPosSale): Promise<PosSale> {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0].replace(/-/g, '');
    
    const [todayCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(posSales)
      .where(
        and(
          eq(posSales.dealerId, data.dealerId),
          sql`DATE(${posSales.createdAt}) = CURRENT_DATE`
        )
      );
    
    const receiptNumber = `POS-${dateStr}-${String((todayCount?.count || 0) + 1).padStart(3, '0')}`;
    
    const [sale] = await db
      .insert(posSales)
      .values({
        ...data,
        receiptNumber,
      })
      .returning();
    
    return sale;
  }

  async getDealerPosSales(dealerId: string, limit: number = 100): Promise<PosSale[]> {
    return await db
      .select()
      .from(posSales)
      .where(eq(posSales.dealerId, dealerId))
      .orderBy(desc(posSales.createdAt))
      .limit(limit);
  }

  async getPosSaleById(id: number, dealerId: string): Promise<PosSale | undefined> {
    const [sale] = await db
      .select()
      .from(posSales)
      .where(
        and(
          eq(posSales.id, id),
          eq(posSales.dealerId, dealerId)
        )
      );
    
    return sale;
  }

  async getDealerPosSalesStats(dealerId: string): Promise<PosStats> {
    const [todayStats] = await db
      .select({
        count: sql<number>`count(*)::int`,
        total: sql<string>`COALESCE(SUM(${posSales.salePrice}), 0)::text`,
      })
      .from(posSales)
      .where(
        and(
          eq(posSales.dealerId, dealerId),
          sql`DATE(${posSales.createdAt}) = CURRENT_DATE`
        )
      );

    const [weekStats] = await db
      .select({
        count: sql<number>`count(*)::int`,
        total: sql<string>`COALESCE(SUM(${posSales.salePrice}), 0)::text`,
      })
      .from(posSales)
      .where(
        and(
          eq(posSales.dealerId, dealerId),
          sql`${posSales.createdAt} >= date_trunc('week', CURRENT_DATE)`
        )
      );

    const [monthStats] = await db
      .select({
        count: sql<number>`count(*)::int`,
        total: sql<string>`COALESCE(SUM(${posSales.salePrice}), 0)::text`,
      })
      .from(posSales)
      .where(
        and(
          eq(posSales.dealerId, dealerId),
          sql`${posSales.createdAt} >= date_trunc('month', CURRENT_DATE)`
        )
      );

    const [allTimeStats] = await db
      .select({
        count: sql<number>`count(*)::int`,
        total: sql<string>`COALESCE(SUM(${posSales.salePrice}), 0)::text`,
      })
      .from(posSales)
      .where(eq(posSales.dealerId, dealerId));

    return {
      today: { count: todayStats?.count || 0, total: todayStats?.total || '0' },
      week: { count: weekStats?.count || 0, total: weekStats?.total || '0' },
      month: { count: monthStats?.count || 0, total: monthStats?.total || '0' },
      allTime: { count: allTimeStats?.count || 0, total: allTimeStats?.total || '0' },
    };
  }

  // Stripe Connect operations
  async updateUserStripeConnect(
    userId: string,
    stripeAccountId: string,
    onboardingComplete: boolean,
    payoutsEnabled: boolean
  ): Promise<void> {
    await db
      .update(users)
      .set({
        stripeAccountId,
        stripeOnboardingComplete: onboardingComplete,
        stripePayoutsEnabled: payoutsEnabled,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  // Payout operations
  async createPayout(data: InsertPayout): Promise<Payout> {
    const [payout] = await db.insert(payouts).values(data).returning();
    return payout;
  }

  async getSellerPayouts(sellerId: string): Promise<Payout[]> {
    return await db
      .select()
      .from(payouts)
      .where(eq(payouts.sellerId, sellerId))
      .orderBy(desc(payouts.createdAt));
  }

  async updatePayoutStatus(
    payoutId: number,
    status: string,
    stripeTransferId?: string,
    failureReason?: string,
    completedAt?: Date
  ): Promise<void> {
    const updateData: any = { status };
    if (stripeTransferId) updateData.stripeTransferId = stripeTransferId;
    if (failureReason) updateData.failureReason = failureReason;
    if (completedAt) updateData.completedAt = completedAt;

    await db
      .update(payouts)
      .set(updateData)
      .where(eq(payouts.id, payoutId));
  }

  async getPendingPayouts(sellerId?: string): Promise<Payout[]> {
    if (sellerId) {
      return await db
        .select()
        .from(payouts)
        .where(
          and(
            eq(payouts.sellerId, sellerId),
            eq(payouts.status, 'pending')
          )
        )
        .orderBy(desc(payouts.createdAt));
    }
    
    return await db
      .select()
      .from(payouts)
      .where(eq(payouts.status, 'pending'))
      .orderBy(desc(payouts.createdAt));
  }

  // Search and filter operations
  async searchListings(params: {
    query?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    listingType?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
    userId?: string;
  }): Promise<{ listings: ListingWithDetails[]; total: number }> {
    const {
      query,
      category,
      minPrice,
      maxPrice,
      listingType,
      status = 'active',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      limit = 20,
      offset = 0,
      userId,
    } = params;

    const conditions: any[] = [eq(listings.status, status)];

    if (query) {
      conditions.push(
        or(
          ilike(listings.itemName, `%${query}%`),
          ilike(listings.description, `%${query}%`)
        )
      );
    }

    if (category) {
      conditions.push(eq(listings.category, category));
    }

    if (listingType) {
      conditions.push(eq(listings.listingType, listingType));
    }

    if (minPrice !== undefined) {
      conditions.push(
        or(
          gte(listings.price, minPrice.toString()),
          gte(listings.currentBid, minPrice.toString())
        )
      );
    }

    if (maxPrice !== undefined) {
      conditions.push(
        or(
          lte(listings.price, maxPrice.toString()),
          lte(listings.currentBid, maxPrice.toString())
        )
      );
    }

    const where = and(...conditions);

    const [totalResult] = await db
      .select({ count: count() })
      .from(listings)
      .where(where);

    const total = totalResult?.count || 0;

    let orderByClause: any;
    if (sortBy === 'price') {
      orderByClause = sortOrder === 'asc' 
        ? asc(sql`COALESCE(${listings.currentBid}, ${listings.price})`)
        : desc(sql`COALESCE(${listings.currentBid}, ${listings.price})`);
    } else if (sortBy === 'auctionEndDate') {
      orderByClause = sortOrder === 'asc' ? asc(listings.auctionEndDate) : desc(listings.auctionEndDate);
    } else if (sortBy === 'watchCount') {
      orderByClause = sortOrder === 'asc' ? asc(sql`watch_count`) : desc(sql`watch_count`);
    } else {
      orderByClause = sortOrder === 'asc' ? asc(listings.createdAt) : desc(listings.createdAt);
    }

    const listingsData = await db
      .select({
        listing: listings,
        user: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        },
        bidCount: sql<number>`COUNT(DISTINCT ${bids.id})::int`,
        watchCount: sql<number>`COUNT(DISTINCT ${watchlist.id})::int`,
      })
      .from(listings)
      .leftJoin(users, eq(listings.userId, users.id))
      .leftJoin(bids, eq(listings.id, bids.listingId))
      .leftJoin(watchlist, eq(listings.id, watchlist.listingId))
      .where(where)
      .groupBy(listings.id, users.id)
      .orderBy(orderByClause)
      .limit(limit)
      .offset(offset);

    const listingsWithDetails: ListingWithDetails[] = await Promise.all(
      listingsData.map(async (row) => {
        const isWatched = userId
          ? await this.checkWatchlist(userId, row.listing.id)
          : false;

        return {
          ...row.listing,
          user: row.user,
          bidCount: row.bidCount,
          watchCount: row.watchCount,
          isWatched,
        };
      })
    );

    return { listings: listingsWithDetails, total };
  }

  // Featured listing operations
  async getFeaturedListings(limit: number = 10): Promise<ListingWithDetails[]> {
    const now = new Date();

    const featuredData = await db
      .select({
        listing: listings,
        user: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        },
        bidCount: sql<number>`COUNT(DISTINCT ${bids.id})::int`,
        watchCount: sql<number>`COUNT(DISTINCT ${watchlist.id})::int`,
      })
      .from(listings)
      .leftJoin(users, eq(listings.userId, users.id))
      .leftJoin(bids, eq(listings.id, bids.listingId))
      .leftJoin(watchlist, eq(listings.id, watchlist.listingId))
      .where(
        and(
          eq(listings.featured, true),
          gt(listings.featuredUntil, now),
          eq(listings.status, 'active')
        )
      )
      .groupBy(listings.id, users.id)
      .orderBy(desc(listings.featuredUntil))
      .limit(limit);

    return featuredData.map((row) => ({
      ...row.listing,
      user: row.user,
      bidCount: row.bidCount,
      watchCount: row.watchCount,
    }));
  }

  async setListingFeatured(
    listingId: number,
    featured: boolean,
    featuredUntil?: Date
  ): Promise<void> {
    await db
      .update(listings)
      .set({
        featured,
        featuredUntil,
        updatedAt: new Date(),
      })
      .where(eq(listings.id, listingId));
  }

  // Watchlist operations
  async addToWatchlist(userId: string, listingId: number): Promise<Watchlist> {
    const [watchlistEntry] = await db
      .insert(watchlist)
      .values({ userId, listingId })
      .onConflictDoNothing()
      .returning();
    return watchlistEntry;
  }

  async removeFromWatchlist(userId: string, listingId: number): Promise<void> {
    await db
      .delete(watchlist)
      .where(
        and(
          eq(watchlist.userId, userId),
          eq(watchlist.listingId, listingId)
        )
      );
  }

  async getUserWatchlist(userId: string): Promise<ListingWithDetails[]> {
    const w2 = alias(watchlist, 'w2');
    
    const watchlistData = await db
      .select({
        listing: listings,
        user: {
          id: users.id,
          firstName: users.firstName,
          lastName: users.lastName,
          profileImageUrl: users.profileImageUrl,
        },
        bidCount: sql<number>`COUNT(DISTINCT ${bids.id})::int`,
        watchCount: sql<number>`COUNT(DISTINCT ${w2.id})::int`,
      })
      .from(watchlist)
      .innerJoin(listings, eq(watchlist.listingId, listings.id))
      .leftJoin(users, eq(listings.userId, users.id))
      .leftJoin(bids, eq(listings.id, bids.listingId))
      .leftJoin(w2, eq(listings.id, w2.listingId))
      .where(eq(watchlist.userId, userId))
      .groupBy(listings.id, users.id, watchlist.createdAt)
      .orderBy(desc(watchlist.createdAt));

    return watchlistData.map((row) => ({
      ...row.listing,
      user: row.user,
      bidCount: row.bidCount,
      watchCount: row.watchCount,
      isWatched: true,
    }));
  }

  async checkWatchlist(userId: string, listingId: number): Promise<boolean> {
    const [result] = await db
      .select()
      .from(watchlist)
      .where(
        and(
          eq(watchlist.userId, userId),
          eq(watchlist.listingId, listingId)
        )
      )
      .limit(1);
    return !!result;
  }

  async getWatchlistCount(listingId: number): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(watchlist)
      .where(eq(watchlist.listingId, listingId));
    return result?.count || 0;
  }

  // Notification operations
  async createNotification(data: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(data).returning();
    return notification;
  }

  async getUserNotifications(userId: string, limit: number = 50): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt))
      .limit(limit);
  }

  async getUnreadNotificationCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(notifications)
      .where(and(
        eq(notifications.userId, userId),
        eq(notifications.isRead, false)
      ));
    return result?.count || 0;
  }

  async markNotificationRead(notificationId: number, userId: string): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(and(
        eq(notifications.id, notificationId),
        eq(notifications.userId, userId)
      ));
  }

  async markAllNotificationsRead(userId: string): Promise<void> {
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.userId, userId));
  }

  async deleteNotification(notificationId: number, userId: string): Promise<void> {
    await db
      .delete(notifications)
      .where(and(
        eq(notifications.id, notificationId),
        eq(notifications.userId, userId)
      ));
  }

  // Review operations
  async createReview(data: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(data).returning();
    return review;
  }

  async getListingReviews(listingId: number): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.listingId, listingId))
      .orderBy(desc(reviews.createdAt));
  }

  async getSellerReviews(sellerId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.sellerId, sellerId))
      .orderBy(desc(reviews.createdAt));
  }

  async getSellerAverageRating(sellerId: string): Promise<number> {
    const [result] = await db
      .select({ avg: sql<string>`AVG(${reviews.rating})` })
      .from(reviews)
      .where(eq(reviews.sellerId, sellerId));
    return result?.avg ? parseFloat(result.avg) : 0;
  }

  async updateReviewSellerResponse(reviewId: number, response: string): Promise<void> {
    await db
      .update(reviews)
      .set({ 
        sellerResponse: response,
        updatedAt: new Date()
      })
      .where(eq(reviews.id, reviewId));
  }

  // Offer operations
  async createOffer(data: InsertOffer): Promise<Offer> {
    const [offer] = await db.insert(offers).values(data).returning();
    return offer;
  }

  async getListingOffers(listingId: number): Promise<Offer[]> {
    return await db
      .select()
      .from(offers)
      .where(eq(offers.listingId, listingId))
      .orderBy(desc(offers.createdAt));
  }

  async getReceivedOffers(sellerId: string): Promise<Offer[]> {
    const results = await db
      .select({
        offer: offers,
        listing: listings,
      })
      .from(offers)
      .innerJoin(listings, eq(offers.listingId, listings.id))
      .where(eq(listings.userId, sellerId))
      .orderBy(desc(offers.createdAt));
    
    return results.map(r => r.offer);
  }

  async getSentOffers(buyerId: string): Promise<Offer[]> {
    return await db
      .select()
      .from(offers)
      .where(eq(offers.buyerId, buyerId))
      .orderBy(desc(offers.createdAt));
  }

  async updateOfferStatus(offerId: number, status: string): Promise<void> {
    await db
      .update(offers)
      .set({ 
        status,
        respondedAt: new Date()
      })
      .where(eq(offers.id, offerId));
  }

  // Saved search operations
  async createSavedSearch(data: InsertSavedSearch): Promise<SavedSearch> {
    const [savedSearch] = await db.insert(savedSearches).values(data).returning();
    return savedSearch;
  }

  async getUserSavedSearches(userId: string): Promise<SavedSearch[]> {
    return await db
      .select()
      .from(savedSearches)
      .where(eq(savedSearches.userId, userId))
      .orderBy(desc(savedSearches.createdAt));
  }

  async deleteSavedSearch(searchId: number, userId: string): Promise<void> {
    await db
      .delete(savedSearches)
      .where(and(
        eq(savedSearches.id, searchId),
        eq(savedSearches.userId, userId)
      ));
  }

  async updateSavedSearchAlert(searchId: number, lastAlertSent: Date): Promise<void> {
    await db
      .update(savedSearches)
      .set({ lastAlertSent })
      .where(eq(savedSearches.id, searchId));
  }

  // Analytics operations
  async recordListingView(data: InsertListingView): Promise<void> {
    await db.insert(listingViews).values(data);
  }

  async getListingViewCount(listingId: number): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(listingViews)
      .where(eq(listingViews.listingId, listingId));
    return result?.count || 0;
  }

  async getListingUniqueViewCount(listingId: number): Promise<number> {
    const [result] = await db
      .select({ 
        count: sql<number>`COUNT(DISTINCT COALESCE(${listingViews.userId}, ${listingViews.ipAddress}))`
      })
      .from(listingViews)
      .where(eq(listingViews.listingId, listingId));
    return result?.count || 0;
  }

  async deleteUser(userId: string): Promise<void> {
    await db.delete(notifications).where(eq(notifications.userId, userId));
    await db.delete(watchlist).where(eq(watchlist.userId, userId));
    await db.delete(savedSearches).where(eq(savedSearches.userId, userId));
    await db.delete(listingViews).where(eq(listingViews.userId, userId));
    await db.delete(reviews).where(eq(reviews.reviewerId, userId));
    await db.delete(offers).where(or(eq(offers.buyerId, userId), eq(offers.sellerId, userId)));
    await db.delete(bids).where(eq(bids.userId, userId));
    await db.delete(messages).where(or(eq(messages.senderId, userId), eq(messages.receiverId, userId)));
    await db.delete(transactions).where(or(eq(transactions.buyerId, userId), eq(transactions.sellerId, userId)));
    await db.delete(userInventory).where(eq(userInventory.userId, userId));
    await db.delete(listings).where(eq(listings.userId, userId));
    await db.delete(searchHistory).where(eq(searchHistory.userId, userId));
    await db.delete(users).where(eq(users.id, userId));
  }
}

export const storage = new DatabaseStorage();
