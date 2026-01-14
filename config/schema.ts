import { pgTable, varchar, jsonb, text, serial, integer, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  credits: integer("credits").default(10),
  dailyGenCount: integer("dailyGenCount").default(0),
  lastGenDate: varchar("lastGenDate"),
});

export const projectTable = pgTable("projects", {
  name: text("name").default("Untitled Project"),
  projectId: varchar("projectId").primaryKey(),
  createdBy: varchar("createdBy").notNull(),
  createdOn: timestamp("createdOn").defaultNow(),
});

export const frameTable = pgTable("frames", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  frameId: varchar("frameId").notNull().unique(),
  designCode: text("designCode"),
  projectId: varchar("projectId").notNull(),
  createdOn: timestamp("createdOn").defaultNow(),
});

export const chatTable = pgTable("chats", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  chatMessage: text("chatMessage").notNull(), // ✅ Store JSON as string
  frameId: varchar("frameId").notNull(),
  createdBy: varchar("createdBy").notNull(),
  createdOn: timestamp("createdOn").defaultNow(),
});

export const ratingsTable = pgTable("ratings", {
  id: serial("id").primaryKey(),
  rating: integer("rating").notNull(),
  ipAddress: varchar("ipAddress"),
  createdOn: timestamp("createdOn").defaultNow(),
});

export const generatedImagesTable = pgTable("generated_images", {
  id: serial("id").primaryKey(),
  userEmail: text("userEmail").notNull(),
  imageUrl: text("imageUrl").notNull(), // Storing base64 for now as per constraints
  prompt: text("prompt").notNull(),
  model: text("model").default("Gemini 2.5 Flash Image"),
  createdOn: timestamp("createdOn").defaultNow(),
});
