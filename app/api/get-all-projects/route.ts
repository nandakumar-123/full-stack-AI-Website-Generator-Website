import { db } from "@/config/db";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { eq, inArray, desc } from "drizzle-orm";
import { chatTable, frameTable, projectTable } from "@/config/schema";

export async function GET(req: NextRequest) {
  console.log("🟢 /api/get-all-projects triggered - DEBUG CHECK");
  try {
    const user = await currentUser();

    if (!user?.primaryEmailAddress?.emailAddress) {
      console.warn("⚠️ User not authentication or missing email");
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    const email = user.primaryEmailAddress.emailAddress;
    console.log(`👤 Fetching projects for: ${email}`);

    // ✅ Get the projects created by the current user (ordered by latest)
    const projects = await db
      .select()
      .from(projectTable)
      .where(eq(projectTable.createdBy, email))
      .orderBy(desc(projectTable.createdOn));

    console.log(`📂 Found ${projects.length} projects`);

    // ✅ Use Promise.all to parallelize fetching frames & chats
    const results = await Promise.all(
      projects.map(async (project) => {
        // Fetch frames for this project (usually 1 per project in this simple model)
        const frames = await db
          .select({ frameId: frameTable.frameId })
          .from(frameTable)
          .where(eq(frameTable.projectId, project.projectId));

        const frameIds = frames.map((f) => f.frameId);

        // Fetch chats for all frames in this project
        let chats: any[] = [];
        if (frameIds.length > 0) {
          chats = await db
            .select()
            .from(chatTable)
            .where(inArray(chatTable.frameId, frameIds));
        }

        // Return flattened project structure
        return {
          projectId: project.projectId,
          name: project.name, // ✅ Include project name
          frameId: frameIds[0] || "", // Assuming single frame for now
          chats: chats,
          createdOn: project.createdOn,
        };
      })
    );

    console.log("✅ Successfully prepared project list");
    return NextResponse.json(results);
  } catch (error: any) {
    console.error("🔥 Error fetching projects:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
