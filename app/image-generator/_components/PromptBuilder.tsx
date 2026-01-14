"use client";
import React from 'react';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger
} from "@/components/ui/collapsible";
import {
    ChevronDown,
    Sun,
    Camera,
    Smile,
    Palette,
    Sparkles,
    Zap,
    Aperture,
    Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
// import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge'; // Ensure this exists or use fallback styled div

type ModifierCategory = 'lighting' | 'camera' | 'style' | 'emotion' | 'artist';

interface PromptBuilderProps {
    onAppend: (text: string) => void;
    onOptimize: () => void;
    isOptimizing: boolean;
}

export const PromptBuilder = ({ onAppend, onOptimize, isOptimizing }: PromptBuilderProps) => {

    // Data for enhancements
    const modifiers = {
        lighting: [
            "Cinematic Lighting", "Golden Hour", "Studio Lighting", "Neon Lights",
            "Natural Light", "Dramatic Shadows", "Bioluminescent", "Volumetric Fog",
            "God Rays", "Rim Lighting", "Softbox", "Cyberpunk Glow"
        ],
        camera: [
            "Wide Angle", "Macro Lens", "Drone View", "Bokeh",
            "Fisheye", "Telephoto", "Top Down", "Isometric",
            "GoPro", "8K Resolution", "Depth of Field"
        ],
        style: [
            "Photorealistic", "Cyberpunk", "Anime", "Oil Painting",
            "3D Render", "Watercolor", "Pixel Art", "Vaporwave",
            "Sketch", "Low Poly", "Pop Art", "Noir", "Surrealism"
        ],
        emotion: [
            "Happy", "Mysterious", "Energetic", "Melancholic",
            "Peaceful", "Chaos", "Romantic", "Epic",
            "Dark", "Whimsical", "Ethereal"
        ],
        artist: [
            "Van Gogh Style", "Ghibli Style", "Pixar Style",
            "Cybernetic", "Abstract", "Minimalist",
            "Da Vinci", "Blade Runner Style", "Wes Anderson"
        ]
    };

    return (
        <div className="flex flex-col h-full bg-black/20">
            <div className="p-3 border-b border-white/10 flex items-center justify-between bg-black/40">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Enhancements
                </span>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onOptimize}
                    disabled={isOptimizing}
                    className="h-7 text-xs bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20"
                >
                    {isOptimizing ? <Sparkles className="w-3 h-3 mr-1.5 animate-spin" /> : <Sparkles className="w-3 h-3 mr-1.5" />}
                    Magic Fix
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
                <div className="space-y-3 pb-4">
                    <CategorySection
                        icon={<Palette className="w-3.5 h-3.5 text-pink-400" />}
                        title="Art Style"
                        items={modifiers.style}
                        onSelect={onAppend}
                        defaultOpen={true}
                    />
                    <CategorySection
                        icon={<Sun className="w-3.5 h-3.5 text-yellow-400" />}
                        title="Lighting"
                        items={modifiers.lighting}
                        onSelect={onAppend}
                    />
                    <CategorySection
                        icon={<Camera className="w-3.5 h-3.5 text-blue-400" />}
                        title="Camera"
                        items={modifiers.camera}
                        onSelect={onAppend}
                    />
                    <CategorySection
                        icon={<Smile className="w-3.5 h-3.5 text-green-400" />}
                        title="Mood"
                        items={modifiers.emotion}
                        onSelect={onAppend}
                    />
                    <CategorySection
                        icon={<Aperture className="w-3.5 h-3.5 text-purple-400" />}
                        title="Theme"
                        items={modifiers.artist}
                        onSelect={onAppend}
                    />
                </div>
            </div>
        </div>
    );
};

const CategorySection = ({ icon, title, items, onSelect, defaultOpen = false }: {
    icon: React.ReactNode,
    title: string,
    items: string[],
    onSelect: (t: string) => void,
    defaultOpen?: boolean
}) => {
    const [isOpen, setIsOpen] = React.useState(defaultOpen);

    return (
        <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="border border-white/5 rounded-lg bg-white/[0.02] overflow-hidden"
        >
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full flex justify-between items-center p-3 h-auto hover:bg-white/5 group">
                    <div className="flex items-center gap-2.5">
                        <div className="bg-white/5 p-1.5 rounded-md group-hover:bg-white/10 transition-colors">
                            {icon}
                        </div>
                        <span className="text-sm font-medium text-gray-300">{title}</span>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="p-2 animate-in slide-in-from-top-1">
                <div className="grid grid-cols-2 gap-2">
                    {items.map((item) => (
                        <Button
                            key={item}
                            variant="ghost"
                            size="sm"
                            className="justify-start h-auto min-h-[36px] py-2 px-3 bg-white/5 text-gray-200 hover:text-white hover:bg-white/10 border border-white/5 hover:border-white/20 text-xs text-left whitespace-normal leading-tight break-words"
                            onClick={() => onSelect(item)}
                        >
                            {item}
                        </Button>
                    ))}
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
};
