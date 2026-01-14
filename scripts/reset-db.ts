
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '../config/schema';
import * as dotenv from 'dotenv';

dotenv.config({ path: './.env' });

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql, { schema });

async function main() {
    console.log("🗑️ Dropping tables to reset state...");
    try {
        await sql`DROP TABLE IF EXISTS "chats" CASCADE`;
        console.log("✅ Dropped chats");
    } catch { }

    try {
        await sql`DROP TABLE IF EXISTS "frames" CASCADE`;
        console.log("✅ Dropped frames");
    } catch { }

    try {
        await sql`DROP TABLE IF EXISTS "projects" CASCADE`;
        console.log("✅ Dropped projects");
    } catch (e) {
        console.log("⚠️ Failed to drop projects:", e);
    }

    try {
        await sql`DROP TABLE IF EXISTS "users" CASCADE`;
        console.log("✅ Dropped users");
    } catch (e) {
        console.log("⚠️ Failed to drop users:", e);
    }

    // Also drop sequences if they persist
    try {
        await sql`DROP SEQUENCE IF EXISTS "projects_id_seq" CASCADE`;
    } catch { }

    console.log("✨ DB Reset Complete. Ready for clean push.");
}

main();
