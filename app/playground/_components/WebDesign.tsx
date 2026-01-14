"use client";
import React, { useEffect, useRef, useState } from "react";
import WebPageTools from "./WebPageTools";
import ElementSettingSection from "./ElementSettingSection";
import { Maximize2, Minimize2, Upload, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Props = {
  generatedCode: string;
  projectId?: string;
  frameId?: string;
};

import { useRouter } from "next/navigation";

function WebDesign({ generatedCode, projectId, frameId }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [selectedScreenSize, setSelectedScreenSize] = useState("web");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedEl, setSelectedEl] = useState<HTMLElement | null>(null);
  const [updatedCode, setUpdatedCode] = useState<string>(generatedCode);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // ✅ Initialize iframe with React/Babel support
  useEffect(() => {
    if (!iframeRef.current) return;
    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    // Initial setup only if empty
    if (!doc.body || doc.body.innerHTML === "") {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>AI Preview</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet" />
          
          <!-- React & ReactDOM -->
          <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
          <!-- Babel for JSX -->
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
          <!-- Lucide Icons -->
          <script src="https://unpkg.com/lucide@latest"></script> 
          <script>window.LucideReact = window.lucide;</script>

          <style>
            body { font-family: 'Inter', sans-serif; background-color: #ffffff; }
            * { transition: all 0.2s ease; }
            ::-webkit-scrollbar { width: 0px; background: transparent; }
          </style>
        </head>
        <body>
          <div id="root"></div>
          <script>
            window.handleError = function(err) {
              document.getElementById('root').innerHTML = '<div style="color:red; padding:20px;">Runtime Error: ' + err.message + '</div>';
              console.error(err);
            }
          </script>
        </body>
        </html>
      `);
      doc.close();
    }
  }, []);

  // ✅ Update the code when user edits text or uploads an image
  const handleInput = () => {
    if (!iframeRef.current?.contentDocument) return;
    const doc = iframeRef.current.contentDocument;
    const updatedHTML = doc.getElementById("root")?.innerHTML || "";
    setUpdatedCode(updatedHTML);
  };

  // ✅ Render generated code (HTML or React)
  useEffect(() => {
    if (!iframeRef.current) return;
    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    // Clean code
    const cleanCode = generatedCode
      ?.replace(/```(html|tsx|jsx|javascript|js|react|nextjs)/gi, "")
      ?.replace(/```/g, "")
      ?.trim();

    if (!cleanCode) return;

    // 🧠 MULTI-FILE JSON DETECTION
    if (cleanCode.startsWith("{") && cleanCode.includes("files")) {
      try {
        const parsed = JSON.parse(cleanCode);
        if (parsed.type === "multi-file" && Array.isArray(parsed.files)) {
          // It's a multi-file project. Show a summary instead of trying to render React.
          const root = doc.getElementById("root");
          if (root) {
            root.innerHTML = `
                    <div style="padding: 40px; text-align: center; font-family: 'Inter', sans-serif;">
                        <div style="background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; padding: 20px; border-radius: 12px; display: inline-block;">
                            <h2 style="font-size: 20px; font-weight: bold; margin-bottom: 10px;">🚀 Project Generated!</h2>
                            <p style="margin-bottom: 20px;">This is a multi-file project.</p>
                            <button id="view-code-btn" style="background-color: #2563eb; color: white; border: none; padding: 10px 20px; font-size: 14px; border-radius: 6px; cursor: pointer; transition: background 0.2s;">
                                View Code
                            </button>
                            <div style="text-align: left; background: white; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 13px; margin-top: 15px;">
                                ${parsed.files.map((f: any) => `<div>📄 ${f.path}</div>`).join('')}
                            </div>
                        </div>
                    </div>
                 `;

            // Add event listener to the button inside the iframe
            const btn = doc.getElementById("view-code-btn");
            if (btn && projectId) {
              btn.onclick = () => {
                // Send message to parent asking to navigate? Or we can try window.top.location
                // Since we are inside iframe, router.push won't work directly if we call it from *generated script*.
                // But we are in WebDesign scope here, effectively injecting HTML.
                // But the click is inside iframe. 
                // Better: We handle the redirect HERE in the React effect, but trigger it via a postMessage or just brute force parent nav?
                // Actually, we can't easily bind 'onclick' to 'router.push' inside the string HTML.
                console.log("Navigating to code view...");
              };
            }
          }

          // 🛑 ALTERNATIVE: Don't rely on button inside iframe. 
          // The iframe is for PREVIEW. 
          // If we can't preview, maybe we should show an overlay *on top* of the iframe in the Main UI?

          return;
        }
      } catch (e) {
        // Not valid JSON, proceed as normal code
      }
    }

    // Detect if code is React/JSX
    const isReact = cleanCode.includes("import React") || cleanCode.includes("export default") || cleanCode.includes("className=");

    if (isReact) {
      try {
        const codeWithoutImports = cleanCode
          .replace(/import\s+.*?;/g, "")
          .replace(/import\s+[\s\S]*?from\s+.*?;/g, "");

        let componentName = "App";
        const exportMatch = cleanCode.match(/export\s+default\s+(?:function\s+)?([A-Za-z0-9_]+)/);
        if (exportMatch && exportMatch[1]) {
          componentName = exportMatch[1];
        }

        const runnableCode = codeWithoutImports.replace(/export\s+default/g, "");

        const scriptContent = `
          try {
            const { useState, useEffect, useRef } = React;
            const { createRoot } = ReactDOM;
            
            // Inject user code
            ${runnableCode}

            // Mount
            const root = createRoot(document.getElementById('root'));
            const TargetComponent = (typeof ${componentName} !== 'undefined') ? ${componentName} : null;
            
            if (TargetComponent) {
              root.render(<TargetComponent />);
            } else {
              throw new Error("Could not find component to render. Ensure you 'export default' your main component.");
            }
          } catch (err) {
            window.handleError(err);
          }
        `;

        // @ts-ignore
        if (doc.defaultView && doc.defaultView.Babel) {
          try {
            // @ts-ignore
            const transpiled = doc.defaultView.Babel.transform(scriptContent, {
              presets: ['react', 'env'],
              filename: 'preview.tsx'
            }).code;

            const script = doc.createElement("script");
            script.type = "text/javascript";
            script.text = transpiled;

            doc.body.innerHTML = '<div id="root"></div>';
            doc.body.appendChild(script);
          } catch (err: any) {
            console.error("Babel Transform Error:", err);
            doc.body.innerHTML = '<div style="color:red; padding:20px;">Transpilation Error: ' + err.message + '</div>';
          }
        }

      } catch (e) {
        console.error("React Transform Error", e);
      }
    } else {
      // Standard HTML
      const root = doc.getElementById("root");
      if (root) root.innerHTML = cleanCode;
    }

    // Attach interactions
    let selectedTemp: HTMLElement | null = null;

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const target = e.target as HTMLElement;

      if (selectedTemp && selectedTemp !== target) {
        selectedTemp.style.outline = "";
        selectedTemp.removeAttribute("contenteditable");
      }

      selectedTemp = target;
      selectedTemp.style.outline = "2px solid red";

      if (selectedTemp.tagName !== "IMG") {
        selectedTemp.setAttribute("contenteditable", "true");
      }

      setSelectedEl(selectedTemp);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedTemp) {
        selectedTemp.style.outline = "";
        selectedTemp.removeAttribute("contenteditable");
        selectedTemp = null;
        setSelectedEl(null);
      }
    };

    doc.body?.addEventListener("click", handleClick);
    doc.body?.addEventListener("input", handleInput);
    doc.addEventListener("keydown", handleKeyDown);

    return () => {
      doc.body?.removeEventListener("click", handleClick);
      doc.body?.removeEventListener("input", handleInput);
      doc.removeEventListener("keydown", handleKeyDown);
    };
  }, [generatedCode]);

  // ✅ Fullscreen toggle
  const toggleFullScreen = () => setIsFullScreen(!isFullScreen);

  // ✅ Replace selected image
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedEl || selectedEl.tagName !== "IMG") return;

    const reader = new FileReader();
    reader.onload = () => {
      const imgSrc = reader.result as string;
      (selectedEl as HTMLImageElement).src = imgSrc;
      const doc = iframeRef.current?.contentDocument;
      const root = doc?.getElementById("root");
      if (root) setUpdatedCode(root.innerHTML);
    };
    reader.readAsDataURL(file);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const handleCopy = () => {
    navigator.clipboard.writeText(updatedCode);
    toast.success("✅ Updated code copied to clipboard!");
  };

  return (
    <div className="flex flex-col gap-8 w-full h-auto bg-gray-50 overflow-y-auto">
      {/* 🌐 Website Preview Section */}
      <div
        className={`flex flex-col lg:flex-row gap-3 ${isFullScreen ? "w-screen h-screen" : "w-full lg:h-[90vh]"
          }`}
      >
        {/* Website Preview */}
        <div className="relative flex-1 flex flex-col border border-gray-200 bg-white shadow-inner p-3 rounded-lg">
          <Button
            onClick={toggleFullScreen}
            variant="outline"
            size="sm"
            className="absolute top-3 right-3 z-10 bg-white shadow-sm"
          >
            {isFullScreen ? (
              <>
                <Minimize2 className="w-4 h-4 mr-1" /> Minimize
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 mr-1" /> Fullscreen
              </>
            )}
          </Button>

          <div className="flex-1 overflow-hidden rounded-lg border border-gray-200 shadow-sm mb-3 flex justify-center items-center">
            <iframe
              ref={iframeRef}
              title="Web Preview"
              className={`border-none rounded-lg transition-all duration-300 ${selectedScreenSize === "mobile" ? "w-[390px]" : "w-full"
                }`}
              style={{ height: "70vh" }}
            ></iframe>

            {/* 🛑 Multi-file Overlay */}
            {generatedCode && generatedCode.trim().startsWith("{") && generatedCode.includes("files") && (() => {
              try {
                const parsed = JSON.parse(generatedCode);
                if (parsed.type === 'multi-file') {
                  return (
                    <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center z-20 transition-all">
                      <div className="bg-white p-6 rounded-xl shadow-2xl border border-blue-100 text-center max-w-sm">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🚀</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Multi-file Project</h3>
                        <p className="text-gray-500 mb-6 text-sm">
                          This project contains multiple files (React/Next.js). We cannot preview it in the browser here.
                        </p>
                        <Button
                          onClick={() => router.push(`/code-view/${projectId}?frameId=${frameId}`)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          View & Edit Code
                        </Button>
                      </div>
                    </div>
                  )
                }
              } catch (e) { return null }
              return null;
            })()}
          </div>

          {/* Toolbar */}
          <div className="pt-2">
            <WebPageTools
              selectedScreenSize={selectedScreenSize}
              setSelectedScreenSize={setSelectedScreenSize}
              generatedCode={generatedCode}
              projectId={projectId}
            />
          </div>
        </div>

        {/* 🧩 Right Panel */}
        {!isFullScreen && (
          <div className="lg:w-[380px] w-full h-auto lg:h-full overflow-y-auto bg-white shadow-md rounded-lg p-4">
            {selectedEl ? (
              selectedEl.tagName === "IMG" ? (
                <div className="flex flex-col gap-3">
                  <p className="font-medium text-sm text-gray-600">
                    Replace selected image:
                  </p>
                  <Button
                    onClick={openFilePicker}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" /> Upload New Image
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <ElementSettingSection
                  selectedEl={selectedEl}
                  clearSelection={() => setSelectedEl(null)}
                  onUpdate={handleInput} // ✅ Trigger code update on style change
                />
              )
            ) : (
              <div className="flex flex-col justify-center items-center h-48 text-gray-400 text-sm">
                <p>No element selected.</p>
                <p className="text-xs">Click any element to edit.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 💻 Live Updated Code Section with Scroll */}
      <div className="bg-[#0d0d0d] text-gray-100 rounded-lg shadow-md mx-auto mb-10 w-[90%] md:w-[80%] p-5 relative">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-lg text-gray-200">
            🧠 Live Updated Code
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="flex items-center gap-2 bg-gray-900 border-gray-700 text-gray-200 hover:bg-gray-800"
          >
            <Copy className="w-4 h-4" /> Copy
          </Button>
        </div>

        {/* Scrollable Updated Code Area */}
        <div
          className="max-h-[400px] overflow-y-auto border border-gray-800 rounded-lg p-3"
          style={{
            scrollbarColor: "#4b5563 #1f2937",
            scrollbarWidth: "thin",
          }}
        >
          <pre className="text-sm font-mono whitespace-pre-wrap leading-relaxed">
            {updatedCode}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default WebDesign;
