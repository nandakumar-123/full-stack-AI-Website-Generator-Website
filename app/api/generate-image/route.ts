import { NextRequest, NextResponse } from "next/server";
const { GoogleGenerativeAI } = require("@google/generative-ai");
import { db } from "@/config/db";
import { usersTable, generatedImagesTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";

export async function GET(req: NextRequest) {
    const user = await currentUser();
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date().toISOString().split('T')[0];
    let dbUser = await db.select().from(usersTable).where(eq(usersTable.email, user.emailAddresses[0].emailAddress)).limit(1);

    if (dbUser.length === 0) {
        return NextResponse.json({ dailyGenCount: 0, limit: 3 });
    }

    const currentUserRecord = dbUser[0];
    let count = currentUserRecord.dailyGenCount || 0;

    if (currentUserRecord.lastGenDate !== today) {
        count = 0;
        // Lazily update DB on next generation, or update here? Updating here is cleaner but GET should be idempotent-ish. 
        // We'll just return 0 without writing to DB to keep GET fast and simple, 
        // the POST will handle the reset/write.
    }

    return NextResponse.json({ dailyGenCount: count, limit: 3 });
}

export async function POST(req: NextRequest) {
    try {
        const { prompt, image } = await req.json();
        const apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const today = new Date().toISOString().split('T')[0];

        // Check/Create User in DB
        let dbUser = await db.select().from(usersTable).where(eq(usersTable.email, user.emailAddresses[0].emailAddress)).limit(1);

        if (dbUser.length === 0) {
            const newUser = await db.insert(usersTable).values({
                name: `${user.firstName} ${user.lastName}`,
                email: user.emailAddresses[0].emailAddress,
                dailyGenCount: 0,
                lastGenDate: today
            }).returning();
            dbUser = [newUser[0]];
        }

        const currentUserRecord = dbUser[0];

        // Reset if new day
        if (currentUserRecord.lastGenDate !== today) {
            await db.update(usersTable).set({ dailyGenCount: 0, lastGenDate: today }).where(eq(usersTable.id, currentUserRecord.id));
            currentUserRecord.dailyGenCount = 0;
        }

        // Check Limit
        if ((currentUserRecord.dailyGenCount || 0) >= 3) {
            return NextResponse.json({
                error: "Daily limit reached (3/3). Try again tomorrow!",
                limitReached: true
            }, { status: 403 });
        }

        // Increment Count
        await db.update(usersTable)
            .set({ dailyGenCount: (currentUserRecord.dailyGenCount || 0) + 1 })
            .where(eq(usersTable.id, currentUserRecord.id));

        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }

        // 🍌 Nano Banana (Gemini 2.5 Flash Image)
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash-image" });

        console.log("🍌 Requesting Nano Banana Generation for:", prompt);
        if (image) console.log("🍌 With Reference Image");

        let requestContents;
        if (image) {
            // Processing Base64 Image for Gemini
            // Expected format: "data:image/png;base64,..."
            // Gemini needs just the base64 string and mimeType
            const matches = image.match(/^data:(.+?);base64,(.+)$/);
            if (!matches || matches.length !== 3) {
                return NextResponse.json({ error: "Invalid image format" }, { status: 400 });
            }
            const mimeType = matches[1];
            const base64Data = matches[2];

            requestContents = [
                {
                    role: 'user', parts: [
                        { text: prompt },
                        { inlineData: { mimeType: mimeType, data: base64Data } }
                    ]
                }
            ];
        } else {
            requestContents = [{ role: 'user', parts: [{ text: prompt }] }];
        }

        // Some experimental models require specific generation config
        const result = await model.generateContent({
            contents: requestContents,
        });

        const response = await result.response;

        // Log complete response for debugging
        console.log("🍌 Full Response Object:", JSON.stringify(response, null, 2));

        const candidates = response.candidates;
        if (!candidates || candidates.length === 0) {
            console.error("🍌 No candidates returned.");
            return NextResponse.json({ error: "Model returned no candidates. It might be overloaded or the prompt was blocked." }, { status: 500 });
        }

        const firstCandidate = candidates[0];

        // Check for safety finish reason
        if (firstCandidate.finishReason !== "STOP") {
            console.warn("🍌 Finish Reason:", firstCandidate.finishReason);
            if (firstCandidate.finishReason === "SAFETY") {
                return NextResponse.json({ error: "Image generation blocked by safety filters." }, { status: 400 });
            }
        }

        // Check for Inline Data (Base64)
        if (firstCandidate.content?.parts) {
            for (const part of firstCandidate.content.parts) {
                if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
                    console.log("🍌 Found Inline Image!");
                    const base64Image = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;

                    // SAVE TO DB
                    try {
                        await db.insert(generatedImagesTable).values({
                            userEmail: user.emailAddresses[0].emailAddress,
                            imageUrl: base64Image,
                            prompt: prompt,
                            model: "Gemini 2.5 Flash Image"
                        });
                        console.log("✅ Image saved to DB");
                    } catch (dbError) {
                        console.error("Failed to save image to DB:", dbError);
                        // Don't fail the request if DB save fails, just log it.
                    }

                    return NextResponse.json({ imageUrl: base64Image });
                }
            }
        }

        // Attempt to return whatever text was generated if no image found
        // This helps debug if the model just "talked" instead of drawing.
        const textPart = firstCandidate.content?.parts?.find((p: any) => p.text);
        if (textPart) {
            console.log("🍌 Model returned text instead of image:", textPart.text);
            return NextResponse.json({ error: `Model returned text: ${textPart.text.substring(0, 100)}...` }, { status: 500 });
        }

        return NextResponse.json({ error: "No image data found in response. check server logs." }, { status: 500 });

    } catch (error: any) {
        console.error("🔥 Server Error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to generate image" },
            { status: 500 }
        );
    }
}
