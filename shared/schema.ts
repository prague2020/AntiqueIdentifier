import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  varchar,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: varchar("username", { length: 255 }).unique(),
  password: varchar("password", { length: 255 }),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  accountType: varchar("account_type", { length: 50 }).default('individual'),
  stripeAccountId: varchar("stripe_account_id"),
  stripeOnboardingComplete: boolean("stripe_onboarding_complete").default(false),
  stripePayoutsEnabled: boolean("stripe_payouts_enabled").default(false),
  isAdmin: boolean("is_admin").default(false),
  subscriptionTier: varchar("subscription_tier", { length: 50 }).default('none'),
  subscriptionExpiresAt: timestamp("subscription_expires_at"),
  resetPasswordToken: varchar("reset_password_token", { length: 255 }),
  resetPasswordExpires: timestamp("reset_password_expires"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// User inventory - antiques saved to user's personal collection
export const userInventory = pgTable("user_inventory", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  itemName: varchar("item_name", { length: 500 }),
  category: varchar("category", { length: 255 }),
  description: text("description"),
  history: text("history"),
  maker: varchar("maker", { length: 255 }),
  dateCreated: varchar("date_created", { length: 255 }),
  culture: varchar("culture", { length: 255 }),
  materials: text("materials"),
  imageUrl: text("image_url"),
  estimatedValueMin: numeric("estimated_value_min", { precision: 10, scale: 2 }),
  estimatedValueMax: numeric("estimated_value_max", { precision: 10, scale: 2 }),
  gptAnalysis: jsonb("gpt_analysis"),
  googleLensResults: jsonb("google_lens_results"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Marketplace listings
export const listings = pgTable("listings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  inventoryId: integer("inventory_id").references(() => userInventory.id, { onDelete: 'set null' }),
  itemName: varchar("item_name", { length: 500 }).notNull(),
  category: varchar("category", { length: 255 }),
  description: text("description"),
  imageUrl: text("image_url"),
  images: text("images").array(),
  listingType: varchar("listing_type", { length: 50 }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }),
  reservePrice: numeric("reserve_price", { precision: 10, scale: 2 }),
  marketPrice: numeric("market_price", { precision: 10, scale: 2 }),
  currentBid: numeric("current_bid", { precision: 10, scale: 2 }),
  status: varchar("status", { length: 50 }).default('active'),
  auctionEndDate: timestamp("auction_end_date"),
  reserveFeePaid: boolean("reserve_fee_paid").default(false),
  featured: boolean("featured").default(false),
  featuredUntil: timestamp("featured_until"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Bids for auction listings
export const bids = pgTable("bids", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  bidAmount: numeric("bid_amount", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Transactions
export const transactions = pgTable("transactions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").notNull().references(() => listings.id),
  buyerId: varchar("buyer_id").notNull().references(() => users.id),
  sellerId: varchar("seller_id").notNull().references(() => users.id),
  salePrice: numeric("sale_price", { precision: 10, scale: 2 }).notNull(),
  commissionRate: numeric("commission_rate", { precision: 5, scale: 2 }).notNull(),
  commissionAmount: numeric("commission_amount", { precision: 10, scale: 2 }).notNull(),
  sellerPayout: numeric("seller_payout", { precision: 10, scale: 2 }).notNull(),
  stripePaymentId: varchar("stripe_payment_id"),
  status: varchar("status", { length: 50 }).default('pending'),
  createdAt: timestamp("created_at").defaultNow(),
});

// Messages between buyers and sellers
export const messages = pgTable("messages", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").references(() => listings.id),
  senderId: varchar("sender_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  recipientId: varchar("recipient_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin settings
export const adminSettings = pgTable("admin_settings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  settingKey: varchar("setting_key", { length: 100 }).unique().notNull(),
  settingValue: text("setting_value").notNull(),
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// POS Sales - in-person sales for dealer accounts
export const posSales = pgTable("pos_sales", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  dealerId: varchar("dealer_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  inventoryId: integer("inventory_id").references(() => userInventory.id, { onDelete: 'set null' }),
  itemName: varchar("item_name", { length: 500 }).notNull(),
  salePrice: numeric("sale_price", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }).notNull(),
  customerName: varchar("customer_name", { length: 255 }),
  customerEmail: varchar("customer_email", { length: 255 }),
  customerPhone: varchar("customer_phone", { length: 50 }),
  notes: text("notes"),
  receiptNumber: varchar("receipt_number", { length: 100 }).unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Payouts - track seller earnings transfers via Stripe Connect
export const payouts = pgTable("payouts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sellerId: varchar("seller_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  transactionId: integer("transaction_id").references(() => transactions.id),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  stripeTransferId: varchar("stripe_transfer_id"),
  status: varchar("status", { length: 50 }).default('pending'),
  failureReason: text("failure_reason"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

// Watchlist - user favorites for tracking interesting items
export const watchlist = pgTable("watchlist", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("watchlist_unique_idx").on(table.userId, table.listingId),
]);

// Reviews and ratings for sellers
export const reviews = pgTable("reviews", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  sellerId: varchar("seller_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  buyerId: varchar("buyer_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  transactionId: integer("transaction_id").references(() => transactions.id),
  rating: integer("rating").notNull(),
  title: varchar("title", { length: 255 }),
  comment: text("comment"),
  sellerResponse: text("seller_response"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Offers for fixed-price listings
export const offers = pgTable("offers", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  buyerId: varchar("buyer_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  offerAmount: numeric("offer_amount", { precision: 10, scale: 2 }).notNull(),
  message: text("message"),
  status: varchar("status", { length: 50 }).default('pending'),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
  respondedAt: timestamp("responded_at"),
});

// Brand categories for AI training (stored locally, samples stored in Nyckel)
export const brandCategories = pgTable("brand_categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  description: text("description"),
  sampleCount: integer("sample_count").default(0),
  nyckelFunctionId: varchar("nyckel_function_id", { length: 255 }),
  nyckelSynced: boolean("nyckel_synced").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Brand training samples - stores image data locally for display
export const brandSamples = pgTable("brand_samples", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  categoryId: integer("category_id").notNull().references(() => brandCategories.id, { onDelete: 'cascade' }),
  nyckelSampleId: varchar("nyckel_sample_id", { length: 255 }),
  imageData: text("image_data"), // base64 or URL
  label: varchar("label", { length: 255 }), // custom label/annotation for the image
  createdAt: timestamp("created_at").defaultNow(),
});

// Saved searches with alert configuration
export const savedSearches = pgTable("saved_searches", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  searchName: varchar("search_name", { length: 255 }).notNull(),
  searchQuery: text("search_query"),
  categoryFilter: varchar("category_filter", { length: 255 }),
  minPrice: numeric("min_price", { precision: 10, scale: 2 }),
  maxPrice: numeric("max_price", { precision: 10, scale: 2 }),
  listingTypeFilter: varchar("listing_type_filter", { length: 50 }),
  emailAlerts: boolean("email_alerts").default(false),
  alertFrequency: varchar("alert_frequency", { length: 50 }).default('daily'),
  lastAlertSent: timestamp("last_alert_sent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Notifications for users
export const notifications = pgTable("notifications", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: varchar("type", { length: 100 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  linkUrl: text("link_url"),
  relatedListingId: integer("related_listing_id").references(() => listings.id),
  relatedUserId: varchar("related_user_id").references(() => users.id),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Listing views and analytics tracking
export const listingViews = pgTable("listing_views", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'set null' }),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  viewedAt: timestamp("viewed_at").defaultNow(),
});

// Antiques table - main catalog of antique items
export const antiques = pgTable("antiques", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  itemName: varchar("item_name", { length: 500 }),
  category: varchar("category", { length: 255 }),
  subcategory: varchar("subcategory", { length: 255 }),
  descr: text("descr"),
  history: text("history"),
  maker: varchar("maker", { length: 255 }),
  dateCreated: varchar("date_created", { length: 255 }),
  culture: varchar("culture", { length: 255 }),
  materials: text("materials"),
  dimensions: text("dimensions"),
  museumSource: varchar("museum_source", { length: 255 }),
  images: text("images").array(),
  sku: varchar("sku", { length: 100 }),
  sourceurl: text("sourceurl"),
  imgsrc: text("imgsrc"),
  cyear: varchar("cyear", { length: 50 }),
  country: varchar("country", { length: 100 }),
  cyear2: varchar("cyear2", { length: 50 }),
  smallimg: text("smallimg"),
  used: boolean("used").default(false),
  funcid: varchar("funcid", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Price lookup table for antiques
export const antPrices = pgTable("ant_price", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  antiqueId: integer("antique_id").notNull().references(() => antiques.id, { onDelete: 'cascade' }),
  condition: varchar("condition", { length: 100 }),
  priceExcellent: numeric("price_excellent", { precision: 10, scale: 2 }),
  priceGood: numeric("price_good", { precision: 10, scale: 2 }),
  priceFair: numeric("price_fair", { precision: 10, scale: 2 }),
  pricePoor: numeric("price_poor", { precision: 10, scale: 2 }),
  lastAuctionPrice: numeric("last_auction_price", { precision: 10, scale: 2 }),
  lastAuctionDate: timestamp("last_auction_date"),
  estimatedValue: numeric("estimated_value", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Historical auction data
export const histAuctions = pgTable("hist_auction", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  antiqueId: integer("antique_id").notNull().references(() => antiques.id, { onDelete: 'cascade' }),
  salePrice: numeric("sale_price", { precision: 10, scale: 2 }).notNull(),
  auctionHouse: varchar("auction_house", { length: 255 }),
  description: text("description"),
  itemYear: varchar("item_year", { length: 50 }),
  saleDate: timestamp("sale_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Search history for users
export const searchHistory = pgTable("search_history", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }),
  imageUrl: text("image_url"),
  nyckelResponse: jsonb("nyckel_response"),
  matchedAntiqueId: integer("matched_antique_id").references(() => antiques.id),
  searchedAt: timestamp("searched_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  inventory: many(userInventory),
  listings: many(listings),
  bids: many(bids),
  sentMessages: many(messages, { relationName: 'sentMessages' }),
  receivedMessages: many(messages, { relationName: 'receivedMessages' }),
  searches: many(searchHistory),
  posSales: many(posSales),
  payouts: many(payouts),
  watchlist: many(watchlist),
  reviewsGiven: many(reviews, { relationName: 'reviewsGiven' }),
  reviewsReceived: many(reviews, { relationName: 'reviewsReceived' }),
  offers: many(offers),
  savedSearches: many(savedSearches),
  notifications: many(notifications),
}));

export const userInventoryRelations = relations(userInventory, ({ one, many }) => ({
  user: one(users, {
    fields: [userInventory.userId],
    references: [users.id],
  }),
  listings: many(listings),
  posSales: many(posSales),
}));

export const listingsRelations = relations(listings, ({ one, many }) => ({
  user: one(users, {
    fields: [listings.userId],
    references: [users.id],
  }),
  inventoryItem: one(userInventory, {
    fields: [listings.inventoryId],
    references: [userInventory.id],
  }),
  bids: many(bids),
  messages: many(messages),
  transactions: many(transactions),
  watchers: many(watchlist),
  reviews: many(reviews),
  offers: many(offers),
  views: many(listingViews),
}));

export const bidsRelations = relations(bids, ({ one }) => ({
  listing: one(listings, {
    fields: [bids.listingId],
    references: [listings.id],
  }),
  user: one(users, {
    fields: [bids.userId],
    references: [users.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  listing: one(listings, {
    fields: [transactions.listingId],
    references: [listings.id],
  }),
  buyer: one(users, {
    fields: [transactions.buyerId],
    references: [users.id],
  }),
  seller: one(users, {
    fields: [transactions.sellerId],
    references: [users.id],
  }),
  payout: one(payouts, {
    fields: [transactions.id],
    references: [payouts.transactionId],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  listing: one(listings, {
    fields: [messages.listingId],
    references: [listings.id],
  }),
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
  }),
  recipient: one(users, {
    fields: [messages.recipientId],
    references: [users.id],
  }),
}));

export const antiquesRelations = relations(antiques, ({ many }) => ({
  prices: many(antPrices),
  auctions: many(histAuctions),
  searches: many(searchHistory),
}));

export const antPricesRelations = relations(antPrices, ({ one }) => ({
  antique: one(antiques, {
    fields: [antPrices.antiqueId],
    references: [antiques.id],
  }),
}));

export const histAuctionsRelations = relations(histAuctions, ({ one }) => ({
  antique: one(antiques, {
    fields: [histAuctions.antiqueId],
    references: [antiques.id],
  }),
}));

export const searchHistoryRelations = relations(searchHistory, ({ one }) => ({
  user: one(users, {
    fields: [searchHistory.userId],
    references: [users.id],
  }),
  antique: one(antiques, {
    fields: [searchHistory.matchedAntiqueId],
    references: [antiques.id],
  }),
}));

export const posSalesRelations = relations(posSales, ({ one }) => ({
  dealer: one(users, {
    fields: [posSales.dealerId],
    references: [users.id],
  }),
  inventoryItem: one(userInventory, {
    fields: [posSales.inventoryId],
    references: [userInventory.id],
  }),
}));

export const payoutsRelations = relations(payouts, ({ one }) => ({
  seller: one(users, {
    fields: [payouts.sellerId],
    references: [users.id],
  }),
  transaction: one(transactions, {
    fields: [payouts.transactionId],
    references: [transactions.id],
  }),
}));

export const watchlistRelations = relations(watchlist, ({ one }) => ({
  user: one(users, {
    fields: [watchlist.userId],
    references: [users.id],
  }),
  listing: one(listings, {
    fields: [watchlist.listingId],
    references: [listings.id],
  }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  listing: one(listings, {
    fields: [reviews.listingId],
    references: [listings.id],
  }),
  seller: one(users, {
    fields: [reviews.sellerId],
    references: [users.id],
  }),
  buyer: one(users, {
    fields: [reviews.buyerId],
    references: [users.id],
  }),
  transaction: one(transactions, {
    fields: [reviews.transactionId],
    references: [transactions.id],
  }),
}));

export const offersRelations = relations(offers, ({ one }) => ({
  listing: one(listings, {
    fields: [offers.listingId],
    references: [listings.id],
  }),
  buyer: one(users, {
    fields: [offers.buyerId],
    references: [users.id],
  }),
}));

export const savedSearchesRelations = relations(savedSearches, ({ one }) => ({
  user: one(users, {
    fields: [savedSearches.userId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
  listing: one(listings, {
    fields: [notifications.relatedListingId],
    references: [listings.id],
  }),
  relatedUser: one(users, {
    fields: [notifications.relatedUserId],
    references: [users.id],
  }),
}));

export const listingViewsRelations = relations(listingViews, ({ one }) => ({
  listing: one(listings, {
    fields: [listingViews.listingId],
    references: [listings.id],
  }),
  user: one(users, {
    fields: [listingViews.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertUserInventorySchema = createInsertSchema(userInventory).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertListingSchema = createInsertSchema(listings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertBidSchema = createInsertSchema(bids).omit({
  id: true,
  createdAt: true,
});
export const insertTransactionSchema = createInsertSchema(transactions);
export const insertMessageSchema = createInsertSchema(messages);
export const insertAdminSettingSchema = createInsertSchema(adminSettings);
export const insertBrandCategorySchema = createInsertSchema(brandCategories).omit({
  id: true,
  createdAt: true,
  sampleCount: true,
});
export const insertBrandSampleSchema = createInsertSchema(brandSamples).omit({
  id: true,
  createdAt: true,
});
export const insertPosSaleSchema = createInsertSchema(posSales).omit({
  id: true,
  createdAt: true,
  receiptNumber: true,
});
export const insertPayoutSchema = createInsertSchema(payouts).omit({
  id: true,
  createdAt: true,
});
export const insertWatchlistSchema = createInsertSchema(watchlist).omit({
  id: true,
  createdAt: true,
});
export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertOfferSchema = createInsertSchema(offers).omit({
  id: true,
  createdAt: true,
  respondedAt: true,
});
export const insertSavedSearchSchema = createInsertSchema(savedSearches).omit({
  id: true,
  createdAt: true,
  lastAlertSent: true,
});
export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});
export const insertListingViewSchema = createInsertSchema(listingViews).omit({
  id: true,
  viewedAt: true,
});
export const insertAntiqueSchema = createInsertSchema(antiques);
export const insertAntPriceSchema = createInsertSchema(antPrices);
export const insertHistAuctionSchema = createInsertSchema(histAuctions);
export const insertSearchHistorySchema = createInsertSchema(searchHistory);

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;

export type UserInventory = typeof userInventory.$inferSelect;
export type InsertUserInventory = z.infer<typeof insertUserInventorySchema>;

export type Listing = typeof listings.$inferSelect;
export type InsertListing = z.infer<typeof insertListingSchema>;

export type Bid = typeof bids.$inferSelect;
export type InsertBid = z.infer<typeof insertBidSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type AdminSetting = typeof adminSettings.$inferSelect;
export type InsertAdminSetting = z.infer<typeof insertAdminSettingSchema>;

export type BrandCategory = typeof brandCategories.$inferSelect;
export type InsertBrandCategory = z.infer<typeof insertBrandCategorySchema>;
export type BrandSample = typeof brandSamples.$inferSelect;
export type InsertBrandSample = z.infer<typeof insertBrandSampleSchema>;

export type PosSale = typeof posSales.$inferSelect;
export type InsertPosSale = z.infer<typeof insertPosSaleSchema>;

export type Payout = typeof payouts.$inferSelect;
export type InsertPayout = z.infer<typeof insertPayoutSchema>;

export type Watchlist = typeof watchlist.$inferSelect;
export type InsertWatchlist = z.infer<typeof insertWatchlistSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type Offer = typeof offers.$inferSelect;
export type InsertOffer = z.infer<typeof insertOfferSchema>;

export type SavedSearch = typeof savedSearches.$inferSelect;
export type InsertSavedSearch = z.infer<typeof insertSavedSearchSchema>;

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;

export type ListingView = typeof listingViews.$inferSelect;
export type InsertListingView = z.infer<typeof insertListingViewSchema>;

export type Antique = typeof antiques.$inferSelect;
export type InsertAntique = z.infer<typeof insertAntiqueSchema>;

export type AntPrice = typeof antPrices.$inferSelect;
export type InsertAntPrice = z.infer<typeof insertAntPriceSchema>;

export type HistAuction = typeof histAuctions.$inferSelect;
export type InsertHistAuction = z.infer<typeof insertHistAuctionSchema>;

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = z.infer<typeof insertSearchHistorySchema>;

// Combined types
export type AntiqueWithDetails = Antique & {
  prices?: AntPrice[];
  auctions?: HistAuction[];
};

export type ListingWithDetails = Listing & {
  user?: User;
  bids?: Bid[];
  bidCount?: number;
  watchCount?: number;
  isWatched?: boolean;
};

export type BidWithUser = Bid & {
  user?: User;
};

export type MessageWithDetails = Message & {
  sender?: User;
  recipient?: User;
  listing?: Listing;
};

export type ConversationPreview = {
  partnerId: string;
  partnerName: string;
  partnerImage: string | null;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  listingId: number | null;
  listingName: string | null;
};

export type PosStats = {
  today: { count: number; total: string };
  week: { count: number; total: string };
  month: { count: number; total: string };
  allTime: { count: number; total: string };
};

export type ReviewWithUsers = Review & {
  seller?: User;
  buyer?: User;
  listing?: Listing;
};

export type OfferWithDetails = Offer & {
  buyer?: User;
  listing?: Listing;
};

export type NotificationWithDetails = Notification & {
  listing?: Listing;
  relatedUser?: User;
};

export type ListingAnalytics = {
  listingId: number;
  viewCount: number;
  uniqueViewCount: number;
  watchCount: number;
  bidCount?: number;
  offerCount?: number;
};

// Fractional Assets - High-value antiques available for fractional ownership
export const fractionalAssets = pgTable("fractional_assets", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  itemName: varchar("item_name", { length: 500 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 255 }),
  imageUrl: text("image_url"),
  images: text("images").array(),
  assetType: varchar("asset_type", { length: 50 }).notNull().default('cash'),
  totalValue: numeric("total_value", { precision: 13, scale: 2 }).notNull(),
  totalShares: integer("total_shares").notNull().default(100),
  availableShares: integer("available_shares").notNull(),
  pricePerShare: numeric("price_per_share", { precision: 13, scale: 2 }).notNull(),
  estimatedAnnualReturn: numeric("estimated_annual_return", { precision: 5, scale: 2 }),
  maker: varchar("maker", { length: 255 }),
  dateCreated: varchar("date_created", { length: 255 }),
  condition: varchar("condition", { length: 100 }),
  provenance: text("provenance"),
  tokenStandard: varchar("token_standard", { length: 50 }),
  nftSizeOptions: text("nft_size_options").array(),
  perks: text("perks").array(),
  status: varchar("status", { length: 50 }).default('active'),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type FractionalAsset = typeof fractionalAssets.$inferSelect;
export type InsertFractionalAsset = typeof fractionalAssets.$inferInsert;

// Fractional Shares - User ownership of fractional assets
export const fractionalShares = pgTable("fractional_shares", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  assetId: integer("asset_id").notNull().references(() => fractionalAssets.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  sharesOwned: integer("shares_owned").notNull(),
  purchasePrice: numeric("purchase_price", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type FractionalShare = typeof fractionalShares.$inferSelect;
export type InsertFractionalShare = typeof fractionalShares.$inferInsert;

// Fractional Trades - Trading history of shares
export const fractionalTrades = pgTable("fractional_trades", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  assetId: integer("asset_id").notNull().references(() => fractionalAssets.id),
  sellerId: varchar("seller_id").references(() => users.id),
  buyerId: varchar("buyer_id").references(() => users.id),
  sharesTraded: integer("shares_traded").notNull(),
  pricePerShare: numeric("price_per_share", { precision: 10, scale: 2 }).notNull(),
  totalAmount: numeric("total_amount", { precision: 10, scale: 2 }).notNull(),
  tradeType: varchar("trade_type", { length: 50 }).notNull(),
  stripePaymentId: varchar("stripe_payment_id"),
  status: varchar("status", { length: 50 }).default('completed'),
  createdAt: timestamp("created_at").defaultNow(),
});

export type FractionalTrade = typeof fractionalTrades.$inferSelect;
export type InsertFractionalTrade = typeof fractionalTrades.$inferInsert;

// Resell Listings - Secondary market for peer-to-peer share trading
export const resellListings = pgTable("resell_listings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  assetId: integer("asset_id").notNull().references(() => fractionalAssets.id, { onDelete: 'cascade' }),
  sellerId: varchar("seller_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  sharesAvailable: integer("shares_available").notNull(),
  pricePerShare: numeric("price_per_share", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).default('active'), // active, sold, cancelled
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ResellListing = typeof resellListings.$inferSelect;
export type InsertResellListing = typeof resellListings.$inferInsert;

export const insertFractionalAssetSchema = createInsertSchema(fractionalAssets);
export const insertFractionalShareSchema = createInsertSchema(fractionalShares);
export const insertFractionalTradeSchema = createInsertSchema(fractionalTrades);
export const insertResellListingSchema = createInsertSchema(resellListings);

export type FractionalAssetWithDetails = FractionalAsset & {
  ownerCount?: number;
  userShares?: number;
  recentTrades?: FractionalTrade[];
};

// NFT Collections - Organized groups of NFTs
export const nftCollections = pgTable("nft_collections", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  slug: varchar("slug", { length: 255 }).unique().notNull(),
  imageUrl: text("image_url"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// NFTs - Individual NFT items
export const nfts = pgTable("nfts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  collectionId: integer("collection_id").notNull().references(() => nftCollections.id, { onDelete: 'cascade' }),
  name: varchar("name", { length: 500 }).notNull(),
  tokenId: varchar("token_id", { length: 255 }).unique().notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description"),
  priceOFT: numeric("price_oft", { precision: 10, scale: 2 }).notNull(),
  rarity: varchar("rarity", { length: 50 }),
  attributes: jsonb("attributes"),
  status: varchar("status", { length: 50 }).default('available'),
  createdAt: timestamp("created_at").defaultNow(),
});

// NFT Ownership - Track who owns which NFTs
export const nftOwnership = pgTable("nft_ownership", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  nftId: integer("nft_id").notNull().references(() => nfts.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  purchasePrice: numeric("purchase_price", { precision: 10, scale: 2 }),
  purchasedAt: timestamp("purchased_at").defaultNow(),
});

// NFT Marketplace Listings - NFTs listed for sale
export const nftListings = pgTable("nft_listings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  nftId: integer("nft_id").notNull().references(() => nfts.id, { onDelete: 'cascade' }),
  sellerId: varchar("seller_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  priceOFT: numeric("price_oft", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).default('active'),
  createdAt: timestamp("created_at").defaultNow(),
  soldAt: timestamp("sold_at"),
});

export type NftCollection = typeof nftCollections.$inferSelect;
export type InsertNftCollection = typeof nftCollections.$inferInsert;
export type Nft = typeof nfts.$inferSelect;
export type InsertNft = typeof nfts.$inferInsert;
export type NftOwnership = typeof nftOwnership.$inferSelect;
export type InsertNftOwnership = typeof nftOwnership.$inferInsert;
export type NftListing = typeof nftListings.$inferSelect;
export type InsertNftListing = typeof nftListings.$inferInsert;

export const insertNftCollectionSchema = createInsertSchema(nftCollections).omit({
  id: true,
  createdAt: true,
});

export const insertNftSchema = createInsertSchema(nfts).omit({
  id: true,
  createdAt: true,
});

export const insertNftOwnershipSchema = createInsertSchema(nftOwnership).omit({
  id: true,
  purchasedAt: true,
});

export const insertNftListingSchema = createInsertSchema(nftListings).omit({
  id: true,
  createdAt: true,
  soldAt: true,
});

export type NftWithDetails = Nft & {
  collection?: NftCollection;
  owner?: User;
  isOwned?: boolean;
  isListed?: boolean;
  listingPrice?: string;
};

// Email Campaigns - For outreach to artists and collectors
export const emailCampaigns = pgTable("email_campaigns", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  campaignName: varchar("campaign_name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  emailBody: text("email_body").notNull(),
  recipients: text("recipients").array().notNull(),
  sentCount: integer("sent_count").default(0),
  failedCount: integer("failed_count").default(0),
  status: varchar("status", { length: 50 }).default('draft'),
  scheduledFor: timestamp("scheduled_for"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type EmailCampaign = typeof emailCampaigns.$inferSelect;
export type InsertEmailCampaign = typeof emailCampaigns.$inferInsert;

// Email Logs - Track individual email sends
export const emailLogs = pgTable("email_logs", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  campaignId: integer("campaign_id").references(() => emailCampaigns.id, { onDelete: 'cascade' }),
  recipientEmail: varchar("recipient_email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 500 }).notNull(),
  emailBody: text("email_body").notNull(),
  status: varchar("status", { length: 50 }).default('pending'),
  errorMessage: text("error_message"),
  resendId: varchar("resend_id", { length: 255 }),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type EmailLog = typeof emailLogs.$inferSelect;
export type InsertEmailLog = typeof emailLogs.$inferInsert;

export const insertEmailCampaignSchema = createInsertSchema(emailCampaigns).omit({
  id: true,
  sentCount: true,
  failedCount: true,
  startedAt: true,
  completedAt: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEmailLogSchema = createInsertSchema(emailLogs).omit({
  id: true,
  createdAt: true,
});

export type EmailCampaignWithStats = EmailCampaign & {
  totalRecipients?: number;
  successRate?: number;
};

// Brand Labels for Fake Detection Training
export const brandLabels = pgTable("brand_labels", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  brandId: integer("brand_id").references(() => brandCategories.id, { onDelete: 'cascade' }),
  nyckelLabelId: varchar("nyckel_label_id", { length: 255 }),
  isAuthentic: boolean("is_authentic").default(true), // true = real, false = fake
  category: varchar("category", { length: 100 }), // product type: "Speedy 25", "Neverfull", "General"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type BrandLabel = typeof brandLabels.$inferSelect;
export type InsertBrandLabel = typeof brandLabels.$inferInsert;

export const insertBrandLabelSchema = createInsertSchema(brandLabels).omit({
  id: true,
  nyckelLabelId: true,
  createdAt: true,
  updatedAt: true,
});

// Training Samples - Photos with assigned labels for AI training
export const trainingSamples = pgTable("training_samples", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  labelId: integer("label_id").references(() => brandLabels.id, { onDelete: 'cascade' }),
  imageUrl: text("image_url").notNull(),
  nyckelSampleId: varchar("nyckel_sample_id", { length: 255 }),
  uploadedBy: varchar("uploaded_by").references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp("created_at").defaultNow(),
});

export type TrainingSample = typeof trainingSamples.$inferSelect;
export type InsertTrainingSample = typeof trainingSamples.$inferInsert;

export const insertTrainingSampleSchema = createInsertSchema(trainingSamples).omit({
  id: true,
  nyckelSampleId: true,
  createdAt: true,
});

// Authentication Checkpoints - Secondary check areas for each product (e.g., Zipper, Fabric, Stitching)
export const authCheckpoints = pgTable("auth_checkpoints", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  brandId: integer("brand_id").references(() => brandCategories.id, { onDelete: 'cascade' }),
  productName: varchar("product_name", { length: 255 }).notNull(),
  checkpointName: varchar("checkpoint_name", { length: 255 }).notNull(),
  description: text("description"),
  photoInstructions: text("photo_instructions"),
  exampleImageUrl: text("example_image_url"),
  nyckelRealLabelId: varchar("nyckel_real_label_id", { length: 255 }),
  nyckelFakeLabelId: varchar("nyckel_fake_label_id", { length: 255 }),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export type AuthCheckpoint = typeof authCheckpoints.$inferSelect;
export type InsertAuthCheckpoint = typeof authCheckpoints.$inferInsert;

export const insertAuthCheckpointSchema = createInsertSchema(authCheckpoints).omit({
  id: true,
  nyckelRealLabelId: true,
  nyckelFakeLabelId: true,
  createdAt: true,
});

// Authentication Sessions - Full authentication flow tracking
export const authSessions = pgTable("auth_sessions_auth", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'set null' }),
  identifiedBrand: varchar("identified_brand", { length: 255 }),
  identifiedProduct: varchar("identified_product", { length: 255 }),
  mainPhotoUrl: text("main_photo_url"),
  mainScore: numeric("main_score", { precision: 5, scale: 2 }),
  mainVerdict: varchar("main_verdict", { length: 50 }),
  overallScore: numeric("overall_score", { precision: 5, scale: 2 }),
  overallVerdict: varchar("overall_verdict", { length: 50 }),
  checkpointsCompleted: integer("checkpoints_completed").default(0),
  totalCheckpoints: integer("total_checkpoints").default(0),
  status: varchar("status", { length: 50 }).default("in_progress"),
  adminOverrideVerdict: varchar("admin_override_verdict", { length: 50 }),
  adminOverrideNotes: text("admin_override_notes"),
  adminOverrideAt: timestamp("admin_override_at"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export type AuthSession = typeof authSessions.$inferSelect;
export type InsertAuthSession = typeof authSessions.$inferInsert;

export const insertAuthSessionSchema = createInsertSchema(authSessions).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

// Authentication Checkpoint Results - Individual checkpoint photo results
export const authCheckpointResults = pgTable("auth_checkpoint_results", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sessionId: integer("session_id").references(() => authSessions.id, { onDelete: 'cascade' }),
  checkpointId: integer("checkpoint_id").references(() => authCheckpoints.id, { onDelete: 'cascade' }),
  photoUrl: text("photo_url"),
  score: numeric("score", { precision: 5, scale: 2 }),
  verdict: varchar("verdict", { length: 50 }),
  nyckelResponse: text("nyckel_response"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type AuthCheckpointResult = typeof authCheckpointResults.$inferSelect;
export type InsertAuthCheckpointResult = typeof authCheckpointResults.$inferInsert;

export const insertAuthCheckpointResultSchema = createInsertSchema(authCheckpointResults).omit({
  id: true,
  createdAt: true,
});

// Relations
export const brandLabelsRelations = relations(brandLabels, ({ one, many }) => ({
  brand: one(brandCategories, {
    fields: [brandLabels.brandId],
    references: [brandCategories.id],
  }),
  samples: many(trainingSamples),
}));

export const trainingSamplesRelations = relations(trainingSamples, ({ one }) => ({
  label: one(brandLabels, {
    fields: [trainingSamples.labelId],
    references: [brandLabels.id],
  }),
  uploader: one(users, {
    fields: [trainingSamples.uploadedBy],
    references: [users.id],
  }),
}));

export const authCheckpointsRelations = relations(authCheckpoints, ({ one, many }) => ({
  brand: one(brandCategories, {
    fields: [authCheckpoints.brandId],
    references: [brandCategories.id],
  }),
  results: many(authCheckpointResults),
}));

export const authSessionsRelations = relations(authSessions, ({ one, many }) => ({
  user: one(users, {
    fields: [authSessions.userId],
    references: [users.id],
  }),
  checkpointResults: many(authCheckpointResults),
}));

export const authCheckpointResultsRelations = relations(authCheckpointResults, ({ one }) => ({
  session: one(authSessions, {
    fields: [authCheckpointResults.sessionId],
    references: [authSessions.id],
  }),
  checkpoint: one(authCheckpoints, {
    fields: [authCheckpointResults.checkpointId],
    references: [authCheckpoints.id],
  }),
}));

// Human Authentication Requests - paid expert review queue
export const humanAuthRequests = pgTable("human_auth_requests", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'set null' }),
  stripeSessionId: varchar("stripe_session_id", { length: 255 }).unique(),
  brandName: varchar("brand_name", { length: 255 }).notNull(),
  productName: varchar("product_name", { length: 255 }).notNull(),
  imageUrl: text("image_url"),
  status: varchar("status", { length: 50 }).default("pending"),
  adminVerdict: varchar("admin_verdict", { length: 50 }),
  adminNotes: text("admin_notes"),
  adminId: varchar("admin_id").references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export type HumanAuthRequest = typeof humanAuthRequests.$inferSelect;
export type InsertHumanAuthRequest = typeof humanAuthRequests.$inferInsert;
export const insertHumanAuthRequestSchema = createInsertSchema(humanAuthRequests).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const bugs = pgTable("bugs", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBugSchema = createInsertSchema(bugs).omit({ id: true, createdAt: true });
export type InsertBug = z.infer<typeof insertBugSchema>;
export type Bug = typeof bugs.$inferSelect;

export const fieldReports = pgTable("field_reports", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'set null' }),
  brandName: text("brand_name"),
  imageUrl: text("image_url"),
  aiResult: text("ai_result"),
  aiConfidence: numeric("ai_confidence"),
  userVerdict: text("user_verdict"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertFieldReportSchema = createInsertSchema(fieldReports).omit({ id: true, createdAt: true });
export type InsertFieldReport = z.infer<typeof insertFieldReportSchema>;
export type FieldReport = typeof fieldReports.$inferSelect;
