import { NextResponse } from "next/server";
import { db } from "@/config/db";
import { chatTable } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function PUT(req: Request) {
  try {
    const { messages, frameId } = await req.json();

    if (!messages || !frameId) {
      return NextResponse.json(
        { error: "Missing messages or frameId" },
        { status: 400 }
      );
    }

    // Convert messages array to string (since chatMessage is text)
    const stringifiedMessages = JSON.stringify(messages);

    const result = await db
      .update(chatTable)
      .set({ chatMessage: stringifiedMessages })
      .where(eq(chatTable.frameId, frameId));

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("🔥 Error saving chat:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
