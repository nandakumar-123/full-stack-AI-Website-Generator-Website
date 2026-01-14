"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";
import { ArrowLeft, Copy, FileCode, FolderOpen, Monitor, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileNode {
    path: string;
    content: string;
}

export default function CodeViewPage() {
    const { projectId } = useParams();
    const searchParams = useSearchParams();
    const frameId = searchParams.get("frameId");
    const router = useRouter();

    const [files, setFiles] = useState<FileNode[]>([]);
    const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
    const [installCommand, setInstallCommand] = useState<string>("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (frameId && projectId) {
            fetchCode();
        }
    }, [frameId, projectId]);

    const fetchCode = async () => {
        try {
            const res = await axios.get(
                `/api/frames?frameId=${frameId}&projectId=${projectId}`
            );
            const data = res.data;
            if (data?.designCode) {
                try {
                    // Try to parse as JSON (multi-file)
                    const parsed = JSON.parse(data.designCode);
                    if (parsed.files && Array.isArray(parsed.files)) {
                        setFiles(parsed.files);
                        setSelectedFile(parsed.files[0]);
                        if (parsed.installCommand) {
                            setInstallCommand(parsed.installCommand);
                        }
                    } else {
                        // Fallback for single file stored as JSON?
                        // If it's just HTML string, it will throw or fail check
                        setFiles([{ path: "index.html", content: data.designCode }]);
                        setSelectedFile({ path: "index.html", content: data.designCode });
                    }
                } catch (e) {
                    // It's a plain string (HTML or single file)
                    setFiles([{ path: "index.html", content: data.designCode }]);
                    setSelectedFile({ path: "index.html", content: data.designCode });
                }
            }
        } catch (error) {
            console.error("Error fetching code:", error);
            toast.error("Failed to load code.");
        } finally {
            setLoading(false);
        }
    };

    const copyCode = () => {
        if (!selectedFile) return;
        navigator.clipboard.writeText(selectedFile.content);
        toast.success("Code copied!");
    };

    return (
        <div className="flex h-screen w-full bg-[#0d0d0d] text-gray-100 font-sans">
            {/* Sidebar - File Explorer */}
            <div className="w-64 border-r border-gray-800 flex flex-col bg-black/50">
                <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                    <span className="font-semibold text-sm flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-blue-400" /> Project Files
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => router.back()} title="Back to Playground">
                        <ArrowLeft className="w-4 h-4" />
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {loading ? (
                        <div className="text-gray-500 text-sm p-4 text-center">Loading...</div>
                    ) : files.length > 0 ? (
                        <div className="flex flex-col gap-1">
                            {files.map((file, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedFile(file)}
                                    className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md w-full text-left transition-colors ${selectedFile?.path === file.path
                                        ? "bg-blue-600/20 text-blue-300"
                                        : "hover:bg-gray-800 text-gray-400"
                                        }`}
                                >
                                    <FileCode className="w-4 h-4 shrink-0" />
                                    <span className="truncate">{file.path}</span>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="text-gray-500 text-sm p-4 text-center">No files found.</div>
                    )}
                </div>

                {/* Installation Section */}
                {installCommand && (
                    <div className="p-4 border-t border-gray-800 bg-black/30">
                        <div className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-2">
                            <Terminal className="w-3 h-3" /> Installation
                        </div>
                        <div className="bg-gray-900 rounded-md p-2 flex items-center justify-between group border border-gray-800">
                            <code className="text-xs text-green-400 truncate font-mono flex-1 mr-2">{installCommand}</code>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-gray-500 hover:text-white"
                                onClick={() => {
                                    navigator.clipboard.writeText(installCommand);
                                    toast.success("Command copied!");
                                }}
                            >
                                <Copy className="w-3 h-3" />
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content - Code Editor View */}
            <div className="flex-1 flex flex-col min-w-0">
                <div className="h-12 border-b border-gray-800 flex items-center justify-between px-4 bg-black/20">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="opacity-50">{projectId} /</span>
                        <span className="font-medium text-white">{selectedFile?.path || "..."}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={copyCode} className="h-8 gap-2 border-gray-700 bg-gray-900 hover:bg-gray-800 text-gray-300">
                        <Copy className="w-3.5 h-3.5" /> Copy
                    </Button>
                </div>

                <div className="flex-1 overflow-auto p-0 relative group">
                    {selectedFile ? (
                        <pre className="text-sm font-mono p-4 min-w-max">
                            <code className="block">{selectedFile.content}</code>
                        </pre>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500">
                            <Monitor className="w-12 h-12 mb-4 opacity-20" />
                            <p>Select a file to view code</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
