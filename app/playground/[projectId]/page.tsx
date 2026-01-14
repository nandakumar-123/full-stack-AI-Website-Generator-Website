"use client";

import React, { useEffect, useState, useRef } from "react";
import PlatgroundHeader from "../_components/PlatgroundHeader";
import ChatSession from "../_components/ChatSection";
import WebDesign from "../_components/WebDesign";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

export type Frame = {
  projectId: string;
  frameId: string;
  designCode: string;
  chatMessages: Messages[];
};

export type Messages = {
  role: string;
  content: string;
  images?: string[];
};

function Playground() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");

  const [framDetail, setFramDetail] = useState<Frame>();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [generatedCode, setGeneratedCode] = useState<string>("");
  const [isDataFetched, setIsDataFetched] = useState(false);

  const autoRunDone = useRef(false);
  const router = useRouter();

  const basePrompt = `
You are an expert AI coding assistant.

Instructions:
1. **If the user asks for a specific framework (Next.js, React, Vue, etc.) or a complex project**:
   - Generate a **multi-file structure**.
   - Output each file strictly using this valid format:
     
     ### FILE: folder/filename.ext
     \`\`\`language
     code...
     \`\`\`

   - **Crucial**: At the very end, output the installation command for dependencies:
     ### INSTALLATION:
     \`\`\`bash
     npm install details...
     \`\`\`

   - Generate all necessary files (e.g., page.tsx, globals.css, components/Navbar.tsx).
   - Do NOT put all code in one block. Separate them clearly.

2. **If the user explicitly asks for HTML/CSS or a simple landing page**:
   - Generate single-file HTML + Tailwind.
   - Output ONLY the HTML code between \`\`\`html ... \`\`\`.

3. **General Queries**:
   - Reply normally.
`;

  // ✅ Fetch Frame Details
  const GetFrameDetails = async () => {
    // Only fetch if we have IDs
    if (!projectId || !frameId) return;

    setLoading(true);
    try {
      const resp = await axios.get(`/api/frames?projectId=${projectId}&frameId=${frameId}`);
      const data = resp.data;
      setFramDetail(data);

      if (data.chatMessages && data.chatMessages.length > 0) {
        setMessages(data.chatMessages);

        // AUTO RUN CHECK: If only 1 message (User) and it's the very first load
        // And if no code has been generated yet
        if (data.chatMessages.length === 1 &&
          data.chatMessages[0].role === 'user' &&
          !autoRunDone.current &&
          !data.designCode) {
          console.log("🚀 Auto-running initial prompt...");
          autoRunDone.current = true;
          // Trigger generation with the message content
          // 🚀 Pass 'data.chatMessages' explicitly to avoid stale state
          SendMessage(data.chatMessages[0].content, true, data.chatMessages);
        }
      }

      if (data.designCode) {
        setGeneratedCode(data.designCode);
      }
      setIsDataFetched(true);
    } catch (e) {
      console.error("Error fetching frame:", e);
      toast.error("Failed to load project data");
    } finally {
      // If auto-run triggered, SendMessage manages loading. 
      // If NOT triggered, we turn off loading here.
      if (!autoRunDone.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    GetFrameDetails();
  }, [projectId, frameId]);


  const SendMessage = async (userInput: string, autoRun = false, startMessages: Messages[] = []) => {
    // Prevent double submission if already loading (unless it's the auto-run kicking in immediately)
    if (loading && !autoRun) return;
    setLoading(true);

    if (!autoRun) {
      setMessages((prev) => [...prev, { role: "user", content: userInput }]);
    }

    try {
      const fullPrompt = `${basePrompt}\nUser input: ${userInput}`;

      // 🚀 FIX: Use 'startMessages' if provided (for auto-run), otherwise fallback to state
      // This avoids stale state issues when calling immediately after setting state.
      let payloadMessages = startMessages.length > 0 ? [...startMessages] : [...messages];

      if (!autoRun) {
        payloadMessages.push({ role: "user", content: fullPrompt });
      } else {
        // Auto-run logic: Ensure the user prompt includes system context
        if (payloadMessages.length > 0) {
          const lastMsg = payloadMessages[payloadMessages.length - 1];
          payloadMessages[payloadMessages.length - 1] = {
            ...lastMsg,
            content: `${basePrompt}\nUser input: ${lastMsg.content}`
          };
        }
      }

      console.log("🚀 Sending Payload:", payloadMessages); // Debug log

      const response = await fetch("/api/ai-model", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: payloadMessages,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        console.error("Failed to parse JSON response:", e);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Error: Received invalid response from server." },
        ]);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        const errMsg =
          data?.error?.message || data?.error || "AI request failed";
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `Error: ${errMsg}` },
        ]);
        setLoading(false);
        return;
      }

      const reply = data.reply;

      // 🧠 MULTI-FILE DETECTION
      if (reply.includes("### FILE:")) {
        // Parse multi-file
        const fileRegex = /### FILE: ?([a-zA-Z0-9_\-./]+)\s+```[a-zA-Z]*\s*([\s\S]*?)```/g;
        const files = [];
        let match;

        while ((match = fileRegex.exec(reply)) !== null) {
          files.push({
            path: match[1].trim(),
            content: match[2].trim()
          });
        }

        // Parse Installation Command
        const installRegex = /### INSTALLATION:\s*```bash\s*([\s\S]*?)```/;
        const installMatch = reply.match(installRegex);
        const installCommand = installMatch ? installMatch[1].trim() : "npm install";

        if (files.length > 0) {
          const multiFileJSON = JSON.stringify({ files, installCommand, type: 'multi-file' });
          // Save and Redirect
          await SaveGeneratedCode(multiFileJSON);

          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: "Project generated! Redirecting to Code View..." },
          ]);

          setTimeout(() => {
            router.push(`/code-view/${projectId}?frameId=${frameId}`);
          }, 1000);

          setLoading(false);
          return;
        }
      }

      // 🧠 SINGLE FILE / HTML DETECTION (Legacy)
      const codeBlockRegex = /```(?:\w+)?\s*([\s\S]*?)\s*```/;
      const match = reply.match(codeBlockRegex);

      if (match && match[1]) {
        const extractedCode = match[1].trim();
        setGeneratedCode(extractedCode); // Updates iframe for simple React/HTML
        setTimeout(() => SaveGeneratedCode(extractedCode), 500);

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: reply.replace(codeBlockRegex, "[Code Updated in Preview]") },
        ]);
      } else if (
        reply?.includes("<div") ||
        reply?.includes("<!DOCTYPE html")
      ) {
        setGeneratedCode(reply);
        setTimeout(() => SaveGeneratedCode(reply), 500);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: reply },
        ]);
      }
    } catch (err) {
      console.error("🔥 Fetch failed:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error contacting AI service." },
      ]);
    }

    setLoading(false);
  };

  // ✅ Save messages only after initial load and valid updates
  useEffect(() => {
    // Only save if data was fetched (to avoid overwriting with empty on initial load)
    // And if there are messages to save.
    if (isDataFetched && messages.length > 0 && !loading) {
      // Debounce or check? For now direct save.
      SaveMessages();
    }
  }, [messages, isDataFetched, loading]);

  const SaveMessages = async () => {
    try {
      await axios.put("/api/chats", { messages, frameId });
      console.log("💾 Chat saved successfully!");
    } catch (error) {
      console.error("❌ Error saving messages:", error);
    }
  };

  // ✅ Save generated code
  const SaveGeneratedCode = async (code: string) => {
    try {
      await axios.put("/api/frames", {
        designCode: code,
        frameId,
        projectId,
      });
      toast.success("🎉 Website saved successfully!");
    } catch (err) {
      console.error("❌ Error saving code:", err);
      toast.error("Failed to save website code");
    }
  };

  return (
    <div>
      <PlatgroundHeader />
      <div className="flex">
        {/* 💬 Chat Section */}
        <ChatSession
          messages={messages}
          onSend={(input: string) => SendMessage(input)}
          isLoading={loading}
        />

        {/* 🌐 Website Preview */}
        <WebDesign
          generatedCode={generatedCode}
          projectId={projectId as string}
          frameId={frameId as string}
        />
      </div>
    </div>
  );
}

export default Playground;
