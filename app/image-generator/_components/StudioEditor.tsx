"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import {
    Crop,
    RotateCcw,
    Check,
    FlipHorizontal,
    FlipVertical,
    Wand2
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface FilterState {
    brightness: number;
    contrast: number;
    saturate: number;
    sepia: number;
    grayscale: number;
    blur: number;
    hue: number;
    invert: number;
    vignette: number;
    noise: number;
}

interface EditorProps {
    filters: FilterState;
    setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
    onRotate: (deg: number) => void;
    onFlip: (dir: 'h' | 'v') => void;
    onReset: () => void;
    onCropStart: () => void;
    isCropping: boolean;
    onCropApply: () => void;
    aspectRatio: string;
    setAspectRatio: (ratio: string) => void;
}

export const StudioEditor = ({
    filters,
    setFilters,
    onRotate,
    onFlip,
    onReset,
    onCropStart,
    isCropping,
    onCropApply,
    aspectRatio,
    setAspectRatio
}: EditorProps) => {

    const updateFilter = (key: keyof FilterState, val: number) => {
        setFilters(prev => ({ ...prev, [key]: val }));
    };

    const PRESETS = [
        { name: "Normal", filters: { brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0, blur: 0, hue: 0, invert: 0, vignette: 0, noise: 0 } },
        { name: "Vibrant", filters: { brightness: 110, contrast: 115, saturate: 140, sepia: 0, grayscale: 0, blur: 0, hue: 0, invert: 0, vignette: 10, noise: 0 } },
        { name: "Noir", filters: { brightness: 90, contrast: 130, saturate: 0, sepia: 0, grayscale: 100, blur: 0, hue: 0, invert: 0, vignette: 40, noise: 20 } },
        { name: "Vintage", filters: { brightness: 100, contrast: 90, saturate: 80, sepia: 50, grayscale: 0, blur: 0, hue: 0, invert: 0, vignette: 30, noise: 10 } },
        { name: "Warmth", filters: { brightness: 105, contrast: 100, saturate: 110, sepia: 30, grayscale: 0, blur: 0, hue: 0, invert: 0, vignette: 0, noise: 0 } },
        { name: "Alien", filters: { brightness: 100, contrast: 120, saturate: 120, sepia: 0, grayscale: 0, blur: 0, hue: 90, invert: 0, vignette: 0, noise: 0 } },
        { name: "Ghost", filters: { brightness: 120, contrast: 90, saturate: 20, sepia: 0, grayscale: 0, blur: 2, hue: 0, invert: 100, vignette: 0, noise: 50 } },
    ];

    return (
        <div className="p-4 space-y-6 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
            <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Creative Studio
                </h3>
                <p className="text-xs text-gray-400 mt-1">Refine your masterpiece</p>
            </div>

            <Tabs defaultValue="adjust" className="w-full">
                <TabsList className="w-full bg-white/5 border border-white/10 p-1 mb-4 h-auto rounded-xl flex gap-1">
                    <TabsTrigger
                        value="adjust"
                        className="flex-1 rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300 py-2 text-xs font-medium uppercase tracking-wider text-blue-400 hover:text-blue-300"
                    >
                        Adjust
                    </TabsTrigger>
                    <TabsTrigger
                        value="filters"
                        className="flex-1 rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300 py-2 text-xs font-medium uppercase tracking-wider text-blue-400 hover:text-blue-300"
                    >
                        Effects
                    </TabsTrigger>
                    <TabsTrigger
                        value="crop"
                        className="flex-1 rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300 py-2 text-xs font-medium uppercase tracking-wider text-blue-400 hover:text-blue-300"
                    >
                        Crop
                    </TabsTrigger>
                </TabsList>

                {/* --- ADJUSTMENTS --- */}
                <TabsContent value="adjust" className="space-y-6 pt-2">
                    <div className="space-y-5">
                        {[
                            { label: 'Brightness', key: 'brightness', min: 0, max: 200, unit: '%' },
                            { label: 'Contrast', key: 'contrast', min: 0, max: 200, unit: '%' },
                            { label: 'Saturation', key: 'saturate', min: 0, max: 200, unit: '%' },
                            { label: 'Vignette', key: 'vignette', min: 0, max: 100, unit: '%' },
                            { label: 'Noise/Grain', key: 'noise', min: 0, max: 100, unit: '%' },
                            { label: 'Blur', key: 'blur', min: 0, max: 20, unit: 'px' },
                            { label: 'Sepia', key: 'sepia', min: 0, max: 100, unit: '%' },
                            { label: 'Hue Rotate', key: 'hue', min: 0, max: 360, unit: '°' },
                            { label: 'Invert', key: 'invert', min: 0, max: 100, unit: '%' },
                        ].map((setting) => (
                            <div key={setting.key} className="space-y-3 group">
                                <div className="flex justify-between items-center text-sm font-medium">
                                    <Label className="text-gray-200 group-hover:text-blue-300 transition-colors cursor-pointer">
                                        {setting.label}
                                    </Label>
                                    <span className="text-xs bg-white/10 text-white px-2 py-0.5 rounded-full font-mono">
                                        {filters[setting.key as keyof FilterState]}{setting.unit}
                                    </span>
                                </div>
                                <Slider
                                    value={[filters[setting.key as keyof FilterState]]}
                                    min={setting.min} max={setting.max} step={setting.key === 'blur' ? 0.5 : 1}
                                    onValueChange={([v]) => updateFilter(setting.key as keyof FilterState, v)}
                                    className="cursor-pointer"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-white/10">
                        <Button variant="outline" onClick={() => onFlip('h')} className="flex-1 bg-white/5 border-white/10 hover:bg-white/10 hover:text-white text-gray-300 transition-all">
                            <FlipHorizontal className="w-4 h-4 mr-2" /> Flip H
                        </Button>
                        <Button variant="outline" onClick={() => onFlip('v')} className="flex-1 bg-white/5 border-white/10 hover:bg-white/10 hover:text-white text-gray-300 transition-all">
                            <FlipVertical className="w-4 h-4 mr-2" /> Flip V
                        </Button>
                    </div>
                </TabsContent>

                {/* --- FILTERS (PRESETS) --- */}
                <TabsContent value="filters" className="space-y-4 pt-2">
                    <p className="text-sm text-gray-300 font-medium">One-Click Magic</p>
                    <div className="grid grid-cols-2 gap-3">
                        {PRESETS.map((preset) => (
                            <Button
                                key={preset.name}
                                variant="outline"
                                className="h-20 flex flex-col items-center justify-center gap-2 bg-white/5 border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group"
                                onClick={() => setFilters({ ...preset.filters })}
                            >
                                <Wand2 className="w-5 h-5 text-purple-400 group-hover:text-blue-400" />
                                <span className="font-medium text-gray-300 group-hover:text-white">{preset.name}</span>
                            </Button>
                        ))}
                    </div>
                </TabsContent>

                {/* --- CROP --- */}
                <TabsContent value="crop" className="space-y-4 pt-2">
                    <div className="space-y-4">
                        <p className="text-sm text-gray-300 font-medium">Aspect Ratio</p>
                        <div className="grid grid-cols-3 gap-2">
                            {['1:1', '16:9', '9:16', '4:3', '3:4', 'Free'].map((ratio) => (
                                <Button
                                    key={ratio}
                                    variant={aspectRatio === ratio ? "secondary" : "outline"}
                                    onClick={() => setAspectRatio(ratio)}
                                    className={`
                                        h-12 text-xs font-semibold tracking-wide transition-all duration-200
                                        ${aspectRatio === ratio
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 border-transparent scale-105'
                                            : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
                                        }
                                    `}
                                >
                                    {ratio}
                                </Button>
                            ))}
                        </div>

                        <div className="pt-6">
                            {!isCropping ? (
                                <Button
                                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg shadow-blue-500/20 py-6"
                                    onClick={onCropStart}
                                >
                                    <Crop className="w-5 h-5 mr-2" /> Start Cropping
                                </Button>
                            ) : (
                                <div className="space-y-3">
                                    <Button
                                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-lg shadow-green-500/20 py-6"
                                        onClick={onCropApply}
                                    >
                                        <Check className="w-5 h-5 mr-2" /> Apply Crop
                                    </Button>
                                    <p className="text-xs text-center text-gray-500">
                                        Drag the corners on the image to adjust
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </TabsContent>
            </Tabs>

            <Button
                variant="ghost"
                className="w-full mt-4 text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all font-medium py-4"
                onClick={onReset}
            >
                <RotateCcw className="w-4 h-4 mr-2" /> Reset All Edits
            </Button>
        </div>
    );
};
