import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { generatedImagesTable } from "@/config/schema";
import { eq, and, desc } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const images = await db.select()
            .from(generatedImagesTable)
            .where(eq(generatedImagesTable.userEmail, user.emailAddresses[0].emailAddress))
            .orderBy(desc(generatedImagesTable.createdOn))
            .limit(12);

        return NextResponse.json(images);
    } catch (error) {
        console.error("Failed to fetch images:", error);
        return NextResponse.json({ error: "Failed to fetch images" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { imageUrl, prompt, model } = await req.json();

        if (!imageUrl || !prompt) {
            return NextResponse.json({ error: "Image URL and Prompt are required" }, { status: 400 });
        }

        const newImage = await db.insert(generatedImagesTable).values({
            userEmail: user.emailAddresses[0].emailAddress,
            imageUrl: imageUrl, // Expecting base64 or URL
            prompt: prompt,
            model: model || "Edited Image"
        }).returning();

        return NextResponse.json(newImage[0]);

    } catch (error) {
        console.error("Failed to save image:", error);
        return NextResponse.json({ error: "Failed to save image" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await req.json();
        if (!id) {
            return NextResponse.json({ error: "ID is required" }, { status: 400 });
        }

        await db.delete(generatedImagesTable)
            .where(and(
                eq(generatedImagesTable.id, id),
                eq(generatedImagesTable.userEmail, user.emailAddresses[0].emailAddress)
            ));

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Failed to delete image:", error);
        return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
    }
}
