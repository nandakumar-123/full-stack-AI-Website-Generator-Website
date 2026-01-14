import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { projectTable } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function PUT(req: NextRequest) {
    try {
        const { projectId, name } = await req.json();

        if (!projectId || !name) {
            return NextResponse.json({ error: "Project ID and Name Required" }, { status: 400 });
        }

        const result = await db
            .update(projectTable)
            .set({ name })
            .where(eq(projectTable.projectId, projectId))
            .returning();

        return NextResponse.json({ success: true, result });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
