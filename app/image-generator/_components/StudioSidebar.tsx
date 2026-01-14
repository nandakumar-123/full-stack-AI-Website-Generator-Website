"use client";
import React from 'react';
import { Button } from '@/components/ui/button';
import {
    Image as ImageIcon,
    Wand2,
    Crop,
    LayoutTemplate,
    Clock,
    Download,
    Share2,
    Settings2,
    Palette,
    Globe,
    Cog,
    Type,
    Sparkles,
    Smile,
    Square
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type SidebarTool = 'generate' | 'edit' | 'library' | 'styles' | 'text' | 'stickers' | 'frames';

interface StudioSidebarProps {
    activeTool: SidebarTool;
    setActiveTool: (t: SidebarTool) => void;
}

export const StudioSidebar = ({ activeTool, setActiveTool }: StudioSidebarProps) => {
    const tools = [
        { id: 'generate', icon: Wand2, label: 'Generate' },
        { id: 'styles', icon: Sparkles, label: 'Styles' },
        { id: 'edit', icon: Settings2, label: 'Edit / Crop' },
        { id: 'stickers', icon: Smile, label: 'Stickers' },
        { id: 'frames', icon: Square, label: 'Frames' },
        { id: 'text', icon: Type, label: 'Add Text' },
        { id: 'library', icon: LayoutTemplate, label: 'Library' },
    ];

    return (
        <div className="w-16 md:w-20 border-r border-white/10 h-full bg-black/40 backdrop-blur-xl flex flex-col items-center py-6 gap-6 z-20">
            <div className="mb-4">
                <Palette className="w-8 h-8 text-purple-500" />
            </div>

            <div className="flex flex-col gap-4 w-full px-2">
                <TooltipProvider>
                    {tools.map((tool) => (
                        <Tooltip key={tool.id}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={activeTool === tool.id ? "secondary" : "ghost"}
                                    onClick={() => setActiveTool(tool.id as SidebarTool)}
                                    className={`w-full aspect-square p-0 rounded-xl transition-all duration-300 ${activeTool === tool.id
                                        ? 'bg-gradient-to-br from-purple-500 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <tool.icon className="w-6 h-6" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                                <p>{tool.label}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </TooltipProvider>
            </div>
        </div>
    );
};
