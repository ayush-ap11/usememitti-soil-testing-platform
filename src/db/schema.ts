import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  role: varchar("role", { length: 50 }).notNull().default("FARMER"),
  preferredLanguage: varchar("preferred_language", { length: 10 })
    .notNull()
    .default("en"),
  village: varchar("village", { length: 255 }),
  district: varchar("district", { length: 255 }),
  state: varchar("state", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  plots: many(plots),
  orders: many(orders),
}));

export const otps = pgTable("otps", {
  id: serial("id").primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const plots = pgTable("plots", {
  id: serial("id").primaryKey(),
  farmerId: integer("farmer_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  lat: numeric("lat", { precision: 10, scale: 7 }).notNull(),
  lng: numeric("lng", { precision: 10, scale: 7 }).notNull(),
  sizeAcres: numeric("size_acres", { precision: 8, scale: 2 }),
  cropHistory: text("crop_history"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const plotsRelations = relations(plots, ({ one, many }) => ({
  farmer: one(users, { fields: [plots.farmerId], references: [users.id] }),
  orders: many(orders),
}));

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  farmerId: integer("farmer_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  plotId: integer("plot_id")
    .notNull()
    .references(() => plots.id, { onDelete: "cascade" }),
  packageType: varchar("package_type", { length: 50 }).notNull(),
  serviceOption: varchar("service_option", { length: 50 }), // ON_SITE | PICKUP
  scheduledSlot: timestamp("scheduled_slot"),
  selectedSteps: jsonb("selected_steps").$type<string[]>().default([]),
  addOns: jsonb("add_ons").$type<string[]>().default([]),
  paymentMethod: varchar("payment_method", { length: 50 }),
  paymentStatus: varchar("payment_status", { length: 50 }).default("PENDING"),
  status: varchar("status", { length: 50 }).default("DRAFT"),
  price: numeric("price", { precision: 10, scale: 2 }).default("0"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const ordersRelations = relations(orders, ({ one, many }) => ({
  farmer: one(users, { fields: [orders.farmerId], references: [users.id] }),
  plot: one(plots, { fields: [orders.plotId], references: [plots.id] }),
  photos: many(orderPhotos),
}));

export const orderPhotos = pgTable("order_photos", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  stepId: varchar("step_id", { length: 50 }),
  url: text("url").notNull(),
  lat: numeric("lat", { precision: 10, scale: 7 }),
  lng: numeric("lng", { precision: 10, scale: 7 }),
  capturedAt: timestamp("captured_at").defaultNow().notNull(),
  capturedBy: varchar("captured_by", { length: 50 }).notNull(),
});

export const orderPhotosRelations = relations(orderPhotos, ({ one }) => ({
  order: one(orders, {
    fields: [orderPhotos.orderId],
    references: [orders.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Plot = typeof plots.$inferSelect;
export type NewPlot = typeof plots.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type OrderPhoto = typeof orderPhotos.$inferSelect;
export type NewOrderPhoto = typeof orderPhotos.$inferInsert;
