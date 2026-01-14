import { NextRequest, NextResponse } from "next/server";
import { chatTable, frameTable, projectTable, usersTable } from "@/config/schema";
import { currentUser, auth } from "@clerk/nextjs/server";
import { db } from "@/config/db";
import { eq, desc, inArray } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { projectId, frameId, messages, credits } = await req.json();
    const user = await currentUser();
    const { has } = await auth();

    const hasUnlimitedAccess = has && has({ plan: "unlimited" });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = user.primaryEmailAddress?.emailAddress || "guest@example.com";
    const name = user.fullName || "Guest";

    console.log("📩 Received:", { projectId, frameId, email });

    // ✅ Insert user safely
    try {
      await db.insert(usersTable).values({ name, email });
    } catch {
      console.log("⚠️ User already exists, skipping insert");
    }

    // ✅ Insert project safely
    try {
      // 🤖 Generate AI Title
      let projectName = "Untitled Project";
      try {
        const apiKey = process.env.GOOGLE_API_KEY;
        // Use the first few words as fallback
        const fallbackName = messages[0]?.content?.split(' ').slice(0, 5).join(' ') || "Untitled Project";
        projectName = fallbackName;

        if (apiKey && messages[0]?.content) {
          const { GoogleGenerativeAI } = require("@google/generative-ai");
          const genAI = new GoogleGenerativeAI(apiKey);
          const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Use the working model

          const prompt = `Generate a very short, concise title (max 4 words) for a website project based on this description: "${messages[0].content.substring(0, 500)}". Do not use quotes or special characters. Just the words.`;

          const result = await model.generateContent(prompt);
          const response = await result.response;
          const title = response.text().trim();
          if (title && title.length < 50) {
            projectName = title;
          }
        }
      } catch (aiError) {
        console.warn("⚠️ AI Title Generation Failed, using fallback:", aiError);
        // Fallback already set
      }

      // 🍌 PLACEHOLDER INJECTION: Default to placeholders
      if (messages[0]) {
        messages[0].content += `\n\n[SYSTEM INSTRUCTION: If the user asks for a website/hero section with an image, and does NOT provide a URL, please use a placeholder image like "https://via.placeholder.com/800x600" or a relevant generic stock placeholder. Do NOT use specific premium assets unless explicitly asked.]`;
      }

      await db.insert(projectTable).values({
        projectId,
        name: projectName,
        createdBy: email,
      });
    } catch {
      console.log("⚠️ Project already exists, skipping insert");
    }

    // ✅ Insert frame safely
    try {
      await db.insert(frameTable).values({
        frameId,
        projectId,
      });
    } catch {
      console.log("⚠️ Frame already exists, skipping insert");
    }

    // ✅ Insert chat message safely (🔥 FIXED JSON)
    try {
      await db.insert(chatTable).values({
        chatMessage: JSON.stringify(messages),
        frameId,
        createdBy: email,
      });
    } catch (err: any) {
      console.error("❌ Chat insert failed:", err.message);
    }

    console.log("✅ All inserts completed successfully");

    // ✅ Deduct credits only if NOT unlimited plan
    if (!hasUnlimitedAccess) {
      await db
        .update(usersTable)
        .set({
          credits: credits - 1,
        })
        //@ts-ignore
        .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
    }

    return NextResponse.json({
      success: true,
      projectId,
      frameId,
    });
  } catch (error: any) {
    console.error("🔥 Internal Server Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await currentUser();

    if (!user?.primaryEmailAddress?.emailAddress) {
      return NextResponse.json({ error: "User not authentication or missing email" }, { status: 401 });
    }

    const email = user.primaryEmailAddress.emailAddress;

    // ✅ Get the projects created by the current user (ordered by latest)
    const projects = await db
      .select()
      .from(projectTable)
      .where(eq(projectTable.createdBy, email))
      .orderBy(desc(projectTable.createdOn));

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

    return NextResponse.json(results);
  } catch (error: any) {
    console.error("🔥 Error fetching projects:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
