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

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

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

// Insert schemas
export const insertAntiqueSchema = createInsertSchema(antiques).omit({
  id: true,
  createdAt: true,
});

export const insertAntPriceSchema = createInsertSchema(antPrices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertHistAuctionSchema = createInsertSchema(histAuctions).omit({
  id: true,
  createdAt: true,
});

export const insertSearchHistorySchema = createInsertSchema(searchHistory).omit({
  id: true,
  searchedAt: true,
});

// Types
export type Antique = typeof antiques.$inferSelect;
export type InsertAntique = z.infer<typeof insertAntiqueSchema>;

export type AntPrice = typeof antPrices.$inferSelect;
export type InsertAntPrice = z.infer<typeof insertAntPriceSchema>;

export type HistAuction = typeof histAuctions.$inferSelect;
export type InsertHistAuction = z.infer<typeof insertHistAuctionSchema>;

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = z.infer<typeof insertSearchHistorySchema>;

// Combined type for antique with pricing and history
export type AntiqueWithDetails = Antique & {
  prices?: AntPrice[];
  auctions?: HistAuction[];
};
