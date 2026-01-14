import { NextRequest, NextResponse } from "next/server";
const { GoogleGenerativeAI } = require("@google/generative-ai");

export async function POST(req: NextRequest) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }

        const apiKey = process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Use text model for prompt engineering

        const systemInstruction = `
            You are an expert AI Art Prompt Engineer. 
            Your task is to take a simple user prompt and rewrite it into a highly detailed, professional image generation prompt.
            
            Improve the prompt by adding:
            - Artistic style (e.g., photorealistic, cyberpunk, oil painting)
            - Lighting details (e.g., volumetric lighting, cinematic lighting, golden hour)
            - Camera angles/settings (e.g., wide angle, macro, 8k resolution, highly detailed)
            - Mood/Atmosphere (e.g., mysterious, energetic, peaceful)
            
            Keep the original intent of the user but make it "Pop".
            Calculated to be the absolute best prompt for an AI image generator.
            
            Return ONLY the rewritten prompt string. Do not add any conversational text.
        `;

        const result = await model.generateContent([
            systemInstruction,
            `User Prompt: "${prompt}"`
        ]);

        const response = await result.response;
        const enhancedPrompt = response.text().trim();

        return NextResponse.json({ enhancedPrompt });

    } catch (error: any) {
        console.error("Prompt Enhancement Failed:", error);
        return NextResponse.json(
            { error: "Failed to enhance prompt" },
            { status: 500 }
        );
    }
}
