// 📁 website_generator/app/api/frames/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { frameTable, chatTable } from "@/config/schema";
import { eq, and } from "drizzle-orm";

// ✅ GET route - Fetch frame by frameId + projectId
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const frameId = searchParams.get("frameId");
    const projectId = searchParams.get("projectId");

    if (!frameId || !projectId) {
      return NextResponse.json(
        { error: "Missing frameId or projectId" },
        { status: 400 }
      );
    }

    console.log("🔍 Looking for Frame:", frameId, "Project:", projectId);

    const frame = await db
      .select()
      .from(frameTable)
      .where(
        and(eq(frameTable.frameId, frameId), eq(frameTable.projectId, projectId))
      );

    // ✅ Fetch chat history
    const chats = await db
      .select()
      .from(chatTable)
      .where(eq(chatTable.frameId, frameId));

    if (!frame || frame.length === 0) {
      console.warn("⚠️ Frame not found. Creating a new one...");
      // ✅ Auto-create frame if missing
      const inserted = await db
        .insert(frameTable)
        .values({
          frameId,
          projectId,
          designCode: "",
        })
        .returning();

      console.log("🆕 Frame Created:", inserted[0]);
      return NextResponse.json({ ...inserted[0], chatMessages: [] }, { status: 201 });
    }

    // ✅ Parse chat messages if needed (stored as JSON string or raw text)
    const formattedChats = chats.map(c => {
      try {
        return JSON.parse(c.chatMessage);
      } catch {
        return { role: "user", content: c.chatMessage };
      }
    }).flat(); // Flatten if stored as arrays

    console.log("✅ Frame Found:", frame[0]);
    return NextResponse.json({ ...frame[0], chatMessages: formattedChats }, { status: 200 });
  } catch (error: any) {
    console.error("🔥 Error fetching frame:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

// ✅ PUT route - Update frame designCode
export async function PUT(req: NextRequest) {
  try {
    const { designCode, frameId, projectId } = await req.json();

    if (!frameId || !projectId) {
      return NextResponse.json(
        { error: "Missing frameId or projectId" },
        { status: 400 }
      );
    }

    const result = await db
      .update(frameTable)
      .set({ designCode })
      .where(
        and(eq(frameTable.frameId, frameId), eq(frameTable.projectId, projectId))
      )
      .returning();

    console.log("📝 Frame Updated:", result);
    return NextResponse.json({ message: "Frame updated successfully!" });
  } catch (error: any) {
    console.error("🔥 Error updating frame:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update frame" },
      { status: 500 }
    );
  }
}
