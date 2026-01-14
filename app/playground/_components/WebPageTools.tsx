import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Monitor,
  SquareArrowOutUpRight,
  TabletSmartphone,
  Copy,
  Download,
} from "lucide-react";
import { toast } from "sonner";

const HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="AI Website Builder - Modern TailwindCSS + Flowbite Template" />
  <title>AI Website Builder</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>
</head>
<body>{CODE}</body>
</html>`;

function WebPageTools({
  selectedScreenSize,
  setSelectedScreenSize,
  generatedCode,
  projectId
}: any) {
  const [showCode, setShowCode] = useState(false);

  // ✅ Open in new tab
  const ViewInNewTab = () => {
    if (!generatedCode) return;

    const cleanCode = HTML_TEMPLATE.replace("{CODE}", generatedCode)
      .replaceAll("```html", "")
      .replaceAll("```", "");

    const blob = new Blob([cleanCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  // ✅ Share Public Link
  const ShareProject = () => {
    if (!projectId) return toast.error("Project ID missing");

    const shareUrl = `${window.location.origin}/view/${projectId}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success("Public link copied to clipboard!");
  }

  // ✅ Copy to clipboard
  const CopyToClipboard = () => {
    if (!generatedCode) return toast.error("No code to copy!");

    const fullHTML = HTML_TEMPLATE.replace("{CODE}", generatedCode)
      .replaceAll("```html", "")
      .replaceAll("```", "");

    navigator.clipboard.writeText(fullHTML);
    toast.success("Full HTML code copied!");
  };

  // ✅ Download both: full site + raw source
  const DownloadCode = () => {
    if (!generatedCode) return toast.error("No code to download!");

    // Full HTML file
    const fullHTML = HTML_TEMPLATE.replace("{CODE}", generatedCode)
      .replaceAll("```html", "")
      .replaceAll("```", "");

    const htmlBlob = new Blob([fullHTML], { type: "text/html" });
    const htmlLink = document.createElement("a");
    htmlLink.href = URL.createObjectURL(htmlBlob);
    htmlLink.download = "ai_website_full.html";
    htmlLink.click();

    // Raw source code file
    const sourceBlob = new Blob([generatedCode], { type: "text/plain" });
    const sourceLink = document.createElement("a");
    sourceLink.href = URL.createObjectURL(sourceBlob);
    sourceLink.download = "ai_website_source_code.txt";
    sourceLink.click();

    toast.success("Website & Source Code downloaded!");
  };

  return (
    <div className="p-2 shadow rounded-xl w-full flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        {/* ✅ Device Buttons */}
        <div className="flex gap-2">
          <Button
            variant="ghost"
            className={selectedScreenSize === "web" ? "border border-primary" : ""}
            onClick={() => setSelectedScreenSize("web")}
          >
            <Monitor />
          </Button>

          <Button
            variant="ghost"
            className={selectedScreenSize === "mobile" ? "border border-primary" : ""}
            onClick={() => setSelectedScreenSize("mobile")}
          >
            <TabletSmartphone />
          </Button>
        </div>

        {/* ✅ Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" onClick={ShareProject}>
            <SquareArrowOutUpRight className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button variant="outline" onClick={ViewInNewTab}>
            View <SquareArrowOutUpRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={() => setShowCode(!showCode)}>
            {showCode ? "Hide Code" : "Show Code"}
          </Button>
          <Button variant="outline" onClick={DownloadCode}>
            <Download className="mr-2 h-4 w-4" /> Download
          </Button>
        </div>
      </div>

      {/* ✅ Code Viewer */}
      {showCode && (
        <div className="relative bg-gray-900 text-gray-100 rounded-lg p-3 mt-2 max-h-72 overflow-y-auto">
          <pre className="text-sm whitespace-pre-wrap">
            {HTML_TEMPLATE.replace("{CODE}", generatedCode || "No code yet.")}
          </pre>
          <Button
            size="sm"
            variant="secondary"
            className="absolute top-2 right-2 bg-gray-800 hover:bg-gray-700"
            onClick={CopyToClipboard}
          >
            <Copy className="h-4 w-4 mr-1" /> Copy Code
          </Button>
        </div>
      )}
    </div>
  );
}

export default WebPageTools;
