import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { projectTable, frameTable, chatTable } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function DELETE(req: NextRequest) {
    try {
        const { projectId } = await req.json();

        if (!projectId) {
            return NextResponse.json({ error: "Proejct ID Required" }, { status: 400 });
        }

        // Delete associated chats
        // Note: In a real app, you might want to join or cascade, but simple manual cleanup works here
        // Find frames for this project to delete their chats
        const frames = await db.select().from(frameTable).where(eq(frameTable.projectId, projectId));

        // Delete all chats for frames in this project
        for (const frame of frames) {
            await db.delete(chatTable).where(eq(chatTable.frameId, frame.frameId));
        }

        // Delete frames
        await db.delete(frameTable).where(eq(frameTable.projectId, projectId));

        // Delete project
        const result = await db.delete(projectTable).where(eq(projectTable.projectId, projectId)).returning();

        return NextResponse.json({ success: true, result });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
