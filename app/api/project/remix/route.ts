import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { projectTable, frameTable } from "@/config/schema";
import { eq, desc } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: NextRequest) {
    try {
        const user = await currentUser();
        const { projectId } = await req.json();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        if (!projectId) {
            return NextResponse.json({ error: "Project ID required" }, { status: 400 });
        }

        // 1. Fetch original project
        const originalProject = await db.select().from(projectTable).where(eq(projectTable.projectId, projectId));
        if (!originalProject || originalProject.length === 0) {
            return NextResponse.json({ error: "Project not found" }, { status: 404 });
        }

        // 2. Fetch latest frame
        const frames = await db
            .select()
            .from(frameTable)
            .where(eq(frameTable.projectId, projectId))
            .limit(1);

        // 3. Create NEW Project
        const newProjectId = uuidv4();
        await db.insert(projectTable).values({
            projectId: newProjectId,
            name: `Remix of ${originalProject[0].name}`,
            createdBy: user.emailAddresses[0]?.emailAddress || "Unknown",
        });

        // 4. Create NEW Frame (Clone)
        const newFrameId = uuidv4();
        const designCode = frames.length > 0 ? frames[0].designCode : "";

        await db.insert(frameTable).values({
            frameId: newFrameId,
            projectId: newProjectId,
            designCode: designCode,
        });

        return NextResponse.json({
            projectId: newProjectId,
            frameId: newFrameId
        });

    } catch (error: any) {
        console.error("Remix error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
