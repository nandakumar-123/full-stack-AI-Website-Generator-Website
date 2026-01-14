import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL is not defined. DB operations will fail.");
}

const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : neon("postgresql://mock:mock@mock:5432/mock");
export const db = drizzle(sql);
