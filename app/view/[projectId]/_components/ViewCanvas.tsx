"use client";
import React, { useEffect, useRef, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

type Props = {
    generatedCode: string;
};

export default function ViewCanvas({ generatedCode }: Props) {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [selectedScreenSize, setSelectedScreenSize] = useState("web");

    // ✅ Initialize iframe with React/Babel support
    useEffect(() => {
        if (!iframeRef.current) return;
        const doc = iframeRef.current.contentDocument;
        if (!doc) return;

        // Initial setup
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
                if (parsed.type === "multi-file") {
                    const root = doc.getElementById("root");
                    if (root) {
                        root.innerHTML = `
                    <div style="padding: 40px; text-align: center; font-family: 'Inter', sans-serif;">
                        <div style="background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; padding: 20px; border-radius: 12px; display: inline-block;">
                            <h2 style="font-size: 20px; font-weight: bold; margin-bottom: 10px;">🚀 Project Generated!</h2>
                            <p style="margin-bottom: 20px;">This is a multi-file project (Next.js/React).</p>
                             <div style="text-align: left; background: white; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 13px; margin-top: 15px;">
                                ${parsed.files.map((f: any) => `<div>📄 ${f.path}</div>`).join('')}
                            </div>
                        </div>
                    </div>
                `;
                    }
                    return;
                }
            } catch (e) { }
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
              throw new Error("Could not find component to render.");
            }
          } catch (err) {
            window.handleError(err);
          }
        `;

                // @ts-ignore
                if (doc.defaultView && doc.defaultView.Babel) {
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
                }

            } catch (e) {
                console.error("React Transform Error", e);
            }
        } else {
            // Standard HTML
            const root = doc.getElementById("root");
            if (root) root.innerHTML = cleanCode;
        }
    }, [generatedCode]);

    return (
        <div className="flex flex-col h-full w-full bg-gray-100 items-center justify-center p-4">
            {/* Device Toolbar */}
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 mb-4 flex gap-4">
                <button
                    onClick={() => setSelectedScreenSize("web")}
                    className={`p-2 rounded-lg transition-colors ${selectedScreenSize === 'web' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-500'}`}
                >
                    <Monitor size={20} />
                </button>
                <button
                    onClick={() => setSelectedScreenSize("mobile")}
                    className={`p-2 rounded-lg transition-colors ${selectedScreenSize === 'mobile' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-500'}`}
                >
                    <Smartphone size={20} />
                </button>
            </div>

            <div className="flex-1 w-full flex justify-center items-center overflow-auto relative">
                <iframe
                    ref={iframeRef}
                    title="Web Preview"
                    className={`border-none bg-white shadow-xl transition-all duration-300 ${isMobile(selectedScreenSize) ? "w-[390px] h-[844px] rounded-[30px] border-8 border-gray-900" : "w-full h-full rounded-lg"}`}
                />
            </div>
        </div>
    );
}

function isMobile(size: string) {
    return size === 'mobile';
}
