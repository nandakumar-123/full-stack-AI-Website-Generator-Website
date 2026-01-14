import { db } from "@/config/db";
import { NextRequest, NextResponse } from "next/server";
import { desc, eq, inArray } from "drizzle-orm";
import { chatTable, frameTable, projectTable } from "@/config/schema";

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
    try {
        // Fetch all projects, ordered by creation date (newest first)
        // Limit to 50 to avoid performance issues for now
        const projects = await db
            .select()
            .from(projectTable)
            .orderBy(desc(projectTable.createdOn))
            .limit(50);

        const results = await Promise.all(
            projects.map(async (project) => {
                // Fetch frames
                const frames = await db
                    .select({ frameId: frameTable.frameId })
                    .from(frameTable)
                    .where(eq(frameTable.projectId, project.projectId));

                const frameIds = frames.map((f) => f.frameId);

                // Fetch chats (optional, maybe just need the first message for description?)
                let chats: any[] = [];
                if (frameIds.length > 0) {
                    // Get just the first chat to determine "description" or prompt
                    chats = await db
                        .select()
                        .from(chatTable)
                        .where(inArray(chatTable.frameId, frameIds))
                        .limit(1);
                }

                // Extract a description from the first user message if possible
                let description = "A generated project.";
                if (chats.length > 0) {
                    try {
                        const parsed = JSON.parse(chats[0].chatMessage);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            // Usually first message is user prompt
                            description = parsed[0].content || description;
                        }
                    } catch (e) {
                        // ignore parse error
                    }
                }

                return {
                    projectId: project.projectId,
                    name: project.name || "Untitled Project",
                    frameId: frameIds[0] || "",
                    description: description.substring(0, 100) + (description.length > 100 ? "..." : ""),
                    createdOn: project.createdOn,
                    createdBy: project.createdBy // Maybe hide email partially?
                };
            })
        );

        return NextResponse.json(results);
    } catch (error: any) {
        console.error("Error fetching showcase:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
