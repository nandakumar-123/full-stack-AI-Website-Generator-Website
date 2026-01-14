"use client";
import React from 'react';
import { Button } from '@/components/ui/button';
import {
    Settings2,
    Crop,
    RotateCcw,
    Layers,
    Palette,
    ScanEye,
    Image,
    Film,
    Sparkles,
    ZoomIn,
    Wand2
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type EditorTool = 'filters' | 'adjust' | 'crop' | 'background' | 'motion' | 'retro' | 'zoom' | 'smart' | 'magic'; // Updated

interface EditorSidebarProps {
    activeTool: EditorTool;
    setActiveTool: (t: EditorTool) => void;
    onReset: () => void;
}

export const EditorSidebar = ({ activeTool, setActiveTool, onReset }: EditorSidebarProps) => {
    const tools = [
        { id: 'filters', icon: Palette, label: 'Filters' },
        { id: 'adjust', icon: Settings2, label: 'Adjust' },
        { id: 'smart', icon: Sparkles, label: 'Smart Vision' },
        { id: 'magic', icon: Wand2, label: 'Magic Studio' },
        { id: 'crop', icon: Crop, label: 'Crop & Rotate' },
        { id: 'background', icon: Image, label: 'Backgrounds' },
        { id: 'motion', icon: Film, label: 'Motion Effects' },
        { id: 'zoom', icon: ZoomIn, label: 'Smart View' },
    ];

    return (
        <div className="w-20 border-r border-white/10 h-full bg-[#0F0F13] flex flex-col items-center py-6 gap-6 z-20 shadow-xl">
            <div className="mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <Layers className="w-6 h-6 text-white" />
                </div>
            </div>

            <div className="flex flex-col gap-3 w-full px-3 flex-1 overflow-y-auto no-scrollbar">
                <TooltipProvider>
                    {tools.map((tool) => (
                        <Tooltip key={tool.id}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={activeTool === tool.id ? "secondary" : "ghost"}
                                    onClick={() => setActiveTool(tool.id as EditorTool)}
                                    className={`w-full aspect-square p-0 rounded-xl transition-all duration-300 group ${activeTool === tool.id
                                        ? 'bg-white text-black shadow-lg shadow-white/10'
                                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <tool.icon className={`w-6 h-6 transition-transform duration-300 ${activeTool === tool.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right" className="bg-black border-white/10 text-white">
                                <p>{tool.label}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </TooltipProvider>
            </div>

            <div className="mt-auto px-3 w-full">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                onClick={onReset}
                                className="w-full aspect-square p-0 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                            >
                                <RotateCcw className="w-6 h-6" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="bg-black border-white/10 text-white">
                            <p>Reset All</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
        </div>
    );
};
