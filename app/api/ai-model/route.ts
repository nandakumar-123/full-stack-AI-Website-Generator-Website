import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  console.log("🟢 /api/ai-model (SDK) triggered");

  try {
    const body = await req.json();
    const { messages } = body;

    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GOOGLE_API_KEY" },
        { status: 401 }
      );
    }

    // 🛑 Validate input
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request: 'messages' should not be empty." },
        { status: 400 }
      );
    }

    // 🧠 Initialize SDK
    const genAI = new GoogleGenerativeAI(apiKey);

    // Use 'gemini-2.5-flash' as the specific pinned version
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 🏗 Construct History
    // Gemini SDK expects history + current message.
    // We need to convert our 'role' (user/assistant) to Gemini 'role' (user/model)
    // and 'content' to parts.

    /* 
       NOTE: The SDK's 'startChat' takes 'history' (previous messages) 
       and then we call 'sendMessage' with the *new* user message.
       However, our 'messages' array INCLUDES the latest user prompt at the end.
       So we separate them.
    */

    const lastMessage = messages[messages.length - 1];
    const historyMessages = messages.slice(0, messages.length - 1);

    // Filter out system messages if any, or merge them? 
    // Gemini doesn't strictly support "system" role in history the same way as OpenAI.
    // Typically we put system prompt in the *first* message or use systemInstruction (if model supports).
    // gemini-2.5-flash supports systemInstruction.

    // Let's parse the history
    const geminiHistory = historyMessages.map((msg: any) => {
      const role = msg.role === "assistant" ? "model" : "user";

      let parts: any[] = [];

      // Handle text
      const text = typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content);
      parts.push({ text });

      // Handle images (if stored in history - usually bulky, might want to skip for older messages to save tokens/bandwidth? 
      // But for correctness we keep them if they exist and are small enough. 
      // If base64 is huge, this might break. Assuming they are manageable.)
      if (msg.images && Array.isArray(msg.images)) {
        msg.images.forEach((img: string) => {
          if (img.startsWith("data:image")) {
            const split = img.split(";");
            const mimeType = split[0].split(":")[1];
            const data = split[1].split(",")[1];
            parts.push({ inlineData: { mimeType, data } });
          }
        });
      }

      return { role, parts };
    });

    // Prepare the *latest* message parts
    let lastMsgParts: any[] = [];
    let lastMsgText = typeof lastMessage.content === "string" ? lastMessage.content : JSON.stringify(lastMessage.content);

    // Add logic for images in the latest message
    if (lastMessage.images && Array.isArray(lastMessage.images)) {
      lastMsgText += `\n\n[SYSTEM: The user has uploaded an image. Please look at it.]`;
      lastMessage.images.forEach((img: string) => {
        if (img.startsWith("data:image")) {
          const split = img.split(";");
          const mimeType = split[0].split(":")[1];
          const data = split[1].split(",")[1];
          lastMsgParts.push({ inlineData: { mimeType, data } });
        }
      });
    }
    lastMsgParts.push(lastMsgText); // Text usually goes last or first, SDK handles array of parts mixed.
    // Actually SDK sendMessage takes `string | Array<string | Part>`.

    // 🏗 Construct History
    // ... (same history logic) ...
    // Note: We need to recreate the chat session for the fallback model if needed.

    const generateContent = async (modelName: string) => {
      console.log(`🚀 Attempting with model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });

      const chat = model.startChat({
        history: geminiHistory,
      });

      const result = await chat.sendMessage(lastMsgParts);
      const response = await result.response;
      return response.text();
    };

    let reply = "";
    try {
      // Try Primary Model
      reply = await generateContent("gemini-2.5-flash");
    } catch (primaryError: any) {
      console.warn("⚠️ Primary model failed, trying fallback...", primaryError.message);

      // Fallback to gemini-2.5-pro (More capable, higher limits sometimes)
      try {
        reply = await generateContent("gemini-2.5-pro");
      } catch (fallbackError: any) {
        console.error("🔥 All models failed:", fallbackError);
        throw fallbackError; // Throw the original or the fallback error?
      }
    }

    console.log("✅ SDK Reply:", reply.slice(0, 50) + "...");

    return NextResponse.json({ reply });

  } catch (error: any) {
    console.error("🔥 SDK Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal SDK Error" },
      { status: 500 }
    );
  }
}
