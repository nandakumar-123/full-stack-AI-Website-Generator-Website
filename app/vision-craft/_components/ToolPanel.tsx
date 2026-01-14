"use client";
import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, X, RotateCw, FlipHorizontal, FlipVertical, Heart, Star, Triangle, Component, Hexagon, Grid3x3, Aperture, LayoutTemplate, Square, Columns, Palette, Frame, SplitSquareHorizontal, Image as ImageIcon, Play, ZoomIn } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { EditorTool } from './EditorSidebar';
import { type ImageFilters } from './EditorCanvas';
import { VisionBackground, VisionAnimations, VisionZoom, VisionMirror, VisionSmart, VisionMagic } from './vision-tools/VisionTools';
import { SmartVisionPanel } from '@/app/vision-craft/_components/vision-tools/SmartVisionPanel';

interface ToolPanelProps {
    activeTool: EditorTool;
    filters: ImageFilters;
    setFilters: React.Dispatch<React.SetStateAction<ImageFilters>>;
    onRotate: () => void;
    onFlip: (dir: 'h' | 'v') => void;
    onCropStart: () => void;
    onCropApply: () => void;
    onCropCancel: () => void;
    isCropping: boolean;
    aspectRatio?: number;
    setAspectRatio?: (aspect: number | undefined) => void;
    isCircular?: boolean;
    setIsCircular?: (v: boolean) => void;
    transform?: { rotate: number; flipH: boolean; flipV: boolean; scale: number };
    setTransform?: React.Dispatch<React.SetStateAction<{ rotate: number; flipH: boolean; flipV: boolean; scale: number }>>;
    onSave?: () => void;
    // New props for Smart Vision
    image?: string | null;
    onImageUpdate?: (newImage: string) => void;
    setCrop?: (crop: any) => void;
}

const FILTER_PRESETS: { name: string; values: Partial<ImageFilters>; previewFilter: string }[] = [
    { name: 'Original', values: {}, previewFilter: 'none' },
    { name: 'Vivid', values: { contrast: 130, saturate: 140 }, previewFilter: 'contrast(1.3) saturate(1.4)' },
    { name: 'Noir', values: { grayscale: 100, contrast: 140 }, previewFilter: 'grayscale(1) contrast(1.4)' },
    { name: 'Silvertone', values: { grayscale: 100, contrast: 90, brightness: 110 }, previewFilter: 'grayscale(1) contrast(0.9) brightness(1.1)' },
    { name: 'Sepia', values: { sepia: 100 }, previewFilter: 'sepia(1)' },
    { name: 'Warm', values: { sepia: 40, saturate: 120, hue: -10 }, previewFilter: 'sepia(0.4) saturate(1.2) hue-rotate(-10deg)' },
    { name: 'Cool', values: { hue: 180, saturate: 90 }, previewFilter: 'hue-rotate(180deg) saturate(0.9)' },
    { name: 'Dramatic', values: { contrast: 150, saturate: 90 }, previewFilter: 'contrast(1.5) saturate(0.9)' },
    { name: 'Vintage', values: { sepia: 60, contrast: 80, brightness: 90, vignette: 30 }, previewFilter: 'sepia(0.6) contrast(0.8) brightness(0.9)' },
    { name: 'Fade', values: { contrast: 80, brightness: 110, saturate: 80 }, previewFilter: 'contrast(0.8) brightness(1.1) saturate(0.8)' },
    { name: 'Matte', values: { contrast: 90, brightness: 110 }, previewFilter: 'contrast(0.9) brightness(1.1)' },
    { name: 'Bleach', values: { contrast: 160, saturate: 20 }, previewFilter: 'contrast(1.6) saturate(0.2)' },
    { name: 'Instant', values: { sepia: 20, brightness: 110, saturate: 130 }, previewFilter: 'sepia(0.2) brightness(1.1) saturate(1.3)' },
    { name: 'Process', values: { hue: 45, saturate: 140 }, previewFilter: 'hue-rotate(45deg) saturate(1.4)' },
    { name: 'Transfer', values: { brightness: 110, sepia: 30, contrast: 90 }, previewFilter: 'brightness(1.1) sepia(0.3) contrast(0.9)' },
    { name: 'Chrome', values: { contrast: 140, saturate: 0 }, previewFilter: 'contrast(1.4) saturate(0)' },
    { name: 'Linear', values: { brightness: 120, contrast: 120 }, previewFilter: 'brightness(1.2) contrast(1.2)' },
    { name: 'Dream', values: { blur: 2, brightness: 110, saturate: 120, vignette: 20 }, previewFilter: 'blur(1px) brightness(1.1) saturate(1.2)' },
    { name: 'Gritty', values: { contrast: 160, noise: 40 }, previewFilter: 'contrast(1.6)' },
    { name: 'Film', values: { sepia: 30, noise: 20, brightness: 110 }, previewFilter: 'sepia(0.3) brightness(1.1)' },
    { name: 'Emerald', values: { hue: 90, saturate: 130 }, previewFilter: 'hue-rotate(90deg) saturate(1.3)' },
    { name: 'Purple Haze', values: { hue: 270, saturate: 130 }, previewFilter: 'hue-rotate(270deg) saturate(1.3)' },
    { name: 'Summer', values: { brightness: 110, sepia: 20, saturate: 120 }, previewFilter: 'brightness(1.1) sepia(0.2) saturate(1.2)' },
    { name: 'Winter', values: { hue: 190, saturate: 80, brightness: 110 }, previewFilter: 'hue-rotate(190deg) saturate(0.8) brightness(1.1)' },
    { name: 'Duotone', values: { contrast: 150, grayscale: 100, sepia: 50 }, previewFilter: 'contrast(1.5) grayscale(1) sepia(0.5)' },
    { name: 'Soft Focus', values: { blur: 1, brightness: 105, contrast: 90 }, previewFilter: 'blur(0.5px) brightness(1.05) contrast(0.9)' },
    { name: 'Haze', values: { contrast: 85, brightness: 115, sepia: 15 }, previewFilter: 'contrast(0.85) brightness(1.15) sepia(0.15)' },
    { name: 'Golden Hour', values: { sepia: 30, saturate: 120, contrast: 110, brightness: 110 }, previewFilter: 'sepia(0.3) saturate(1.2) contrast(1.1) brightness(1.1)' },
    { name: 'Pastel', values: { contrast: 90, brightness: 110, saturate: 80 }, previewFilter: 'contrast(0.9) brightness(1.1) saturate(0.8)' },
    { name: 'Midnight', values: { hue: 240, brightness: 70, contrast: 130 }, previewFilter: 'hue-rotate(240deg) brightness(0.7) contrast(1.3)' },
];

export const ToolPanel = ({
    activeTool,
    filters,
    setFilters,
    onRotate,
    onFlip,
    onCropStart,
    onCropApply,
    onCropCancel,
    isCropping,
    aspectRatio,
    setAspectRatio,
    isCircular,
    setIsCircular,
    transform,
    setTransform,
    onSave,
    image,
    onImageUpdate,
    setCrop
}: ToolPanelProps) => {

    const updateFilter = (key: string, value: number | string | boolean | null | string[]) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const cropOptions = [
        { label: 'Free', aspect: undefined, icon: 'crop' },
        { label: 'Square', aspect: 1, icon: 'square' },
        { label: '16:9', aspect: 16 / 9, icon: 'rectangle' },
        { label: '4:3', aspect: 4 / 3, icon: 'rectangle' },
        { label: 'Circle', aspect: 1, isCircular: true, icon: 'circle' },
        { label: '9:16', aspect: 9 / 16, icon: 'rectangle-vertical' },
        { label: '3:4', aspect: 3 / 4, icon: 'rectangle-vertical' },
        { label: '2:3', aspect: 2 / 3, icon: 'rectangle-vertical' },
        { label: '3:2', aspect: 3 / 2, icon: 'rectangle' },
        { label: '5:4', aspect: 5 / 4, icon: 'rectangle' },
        { label: '4:5', aspect: 4 / 5, icon: 'rectangle-vertical' },
        { label: '21:9', aspect: 21 / 9, icon: 'rectangle' },
        { label: '9:21', aspect: 9 / 21, icon: 'rectangle-vertical' },
        { label: '1:2', aspect: 1 / 2, icon: 'rectangle-vertical' },
        { label: '2:1', aspect: 2 / 1, icon: 'rectangle' },
        { label: 'Cinema', aspect: 2.39, icon: 'rectangle' },
    ];

    if ((activeTool as any) === 'smart') {
        return (
            <SmartVisionPanel
                filters={filters}
                setFilters={setFilters}
                image={image || null}
                onImageUpdate={onImageUpdate || (() => { })}
                setCrop={setCrop}
                onCropStart={onCropStart}
            />
        );
    }

    return (
        <div className="w-80 bg-[#0E0E10] border-l border-white/10 flex flex-col h-full animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-white/10">
                <h3 className="font-semibold text-lg text-white/90 capitalize flex items-center gap-2">
                    {activeTool} Tools
                </h3>
            </div>

            <ScrollArea className="flex-1">
                <div className="p-6 space-y-8">

                    {/* FILTERS */}
                    {activeTool === 'filters' && (
                        <div className="h-[calc(100vh-180px)] overflow-y-auto [&::-webkit-scrollbar]:hidden pb-10">
                            <div className="grid grid-cols-2 gap-3">
                                {FILTER_PRESETS.map((f) => (
                                    <button
                                        key={f.name}
                                        className="h-24 rounded-lg bg-zinc-900 border border-white/10 hover:border-purple-500/50 hover:bg-zinc-800 transition-all flex flex-col items-center justify-center gap-2 group shrink-0"
                                        onClick={() => {
                                            // Reset core filters to defaults first (brightness 100, contrast 100 etc)
                                            // We only reset the properties that filters actually touch to avoid messing up geometry if not intended
                                            // But for a "filter preset" it usually implies a look.
                                            // Let's reset all Color/Light/Effect fields to default, then apply preset.

                                            const defaults: Partial<ImageFilters> = {
                                                brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0,
                                                blur: 0, hue: 0, invert: 0, opacity: 100,
                                                vignette: 0, noise: 0
                                            };

                                            setFilters(prev => ({
                                                ...prev,
                                                ...defaults,
                                                ...f.values
                                            }));
                                        }}
                                    >
                                        <div className={`w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 group-hover:from-purple-600 group-hover:to-blue-600 shadow-lg`}
                                            style={{ filter: f.previewFilter }}
                                        />
                                        <span className="text-xs text-gray-400 group-hover:text-white capitalize">{f.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MAGIC STUDIO */}
                    {activeTool === 'magic' && (
                        <VisionMagic filters={filters} updateFilter={updateFilter} onSave={onSave} />
                    )}

                    {/* SMART VISION */}
                    {activeTool === 'smart' && (
                        <SmartVisionPanel
                            filters={filters}
                            setFilters={setFilters}
                            image={image || null}
                            onImageUpdate={onImageUpdate || (() => { })}
                            setCrop={setCrop}
                            onCropStart={onCropStart}
                        />
                    )}

                    {/* VISION (Computer Vision) */}
                    {/* Legacy Vision Code Disabled */}{false && (
                        <div className="h-[calc(100vh-180px)] overflow-y-auto [&::-webkit-scrollbar]:hidden pb-20">
                            <Accordion type="multiple" defaultValue={["edge", "morph"]} className="w-full space-y-4">

                                {/* 1. EDGE & STRUCTURE */}
                                <AccordionItem value="edge" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Edge & Structure
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"/>`)}>
                                            <span className="font-bold">Laplacian</span>
                                            <span className="text-[10px] text-gray-500">Edge Detection</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="1 2 1 0 0 0 -1 -2 -1"/>`)}>
                                            <span className="font-bold">Sobel X</span>
                                            <span className="text-[10px] text-gray-500">Horizontal Edges</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="1 0 -1 2 0 -2 1 0 -1"/>`)}>
                                            <span className="font-bold">Sobel Y</span>
                                            <span className="text-[10px] text-gray-500">Vertical Edges</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="0 1 0 1 -4 1 0 1 0"/>`)}>
                                            <span className="font-bold">High Pass</span>
                                            <span className="text-[10px] text-gray-500">Sharpening</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-2 -1 0 -1 1 1 0 1 2"/>`)}>
                                            <span className="font-bold">Emboss</span>
                                            <span className="text-[10px] text-gray-500">3D Effect</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0"/>`)}>
                                            <span className="font-bold">Sharpen</span>
                                            <span className="text-[10px] text-gray-500">Enhance Details</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-1 0 1 -1 0 1 -1 0 1"/>`)}>
                                            <span className="font-bold">Prewitt X</span>
                                            <span className="text-[10px] text-gray-500">Vertical Edge</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 2. MORPHOLOGY */}
                                <AccordionItem value="morph" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Morphology
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="dilate" radius="2"/>`)}>
                                            <span className="font-bold">Dilate</span>
                                            <span className="text-[10px] text-gray-500">Thicken Features</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="erode" radius="2"/>`)}>
                                            <span className="font-bold">Erode</span>
                                            <span className="text-[10px] text-gray-500">Thin Features</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="dilate" radius="4"/>`)}>
                                            <span className="font-bold">Max (x4)</span>
                                            <span className="text-[10px] text-gray-500">Strong Dilation</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="erode" radius="4"/>`)}>
                                            <span className="font-bold">Min (x4)</span>
                                            <span className="text-[10px] text-gray-500">Strong Erosion</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 3. COLOR ANALYSIS */}
                                <AccordionItem value="color" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Color Analysis
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Threshold</span>
                                            <span className="text-[10px] text-gray-500">Binary Image</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="discrete" tableValues="0 0.5 1"/><feFuncG type="discrete" tableValues="0 0.5 1"/><feFuncB type="discrete" tableValues="0 0.5 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Posterize</span>
                                            <span className="text-[10px] text-gray-500">Reduce Colors</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Red Channel</span>
                                            <span className="text-[10px] text-gray-500">Isolate Red</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Green Channel</span>
                                            <span className="text-[10px] text-gray-500">Isolate Green</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Blue Channel</span>
                                            <span className="text-[10px] text-gray-500">Isolate Blue</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Invert RGB</span>
                                            <span className="text-[10px] text-gray-500">Negative</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="table" tableValues="0 1 0"/><feFuncG type="table" tableValues="0 1 0"/><feFuncB type="table" tableValues="0 1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Solarize</span>
                                            <span className="text-[10px] text-gray-500">Color Inversion</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="table" tableValues="0 1 0"/><feFuncG type="table" tableValues="0 1 0"/><feFuncB type="table" tableValues="0 1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Solarize</span>
                                            <span className="text-[10px] text-gray-500">Color Inversion</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 5. 3D TEXTURE & LIGHTING */}
                                <AccordionItem value="lighting" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        3D Texture & Lighting
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feDiffuseLighting in="SourceGraphic" lightingColor="white" surfaceScale="5" diffuseConstant="1.2"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting>`)}>
                                            <span className="font-bold">Relief (3D)</span>
                                            <span className="text-[10px] text-gray-500">Texture Map</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feSpecularLighting in="SourceGraphic" surfaceScale="5" specularConstant="1" specularExponent="20" lightingColor="#ffffff"><fePointLight x="-5000" y="-10000" z="20000"/></feSpecularLighting><feComposite in="SourceGraphic" operator="in" result="specular"/><feComposite in="SourceGraphic" in2="specular" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>`)}>
                                            <span className="font-bold">Glossy</span>
                                            <span className="text-[10px] text-gray-500">Specular Highlight</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="1 1 1 1 -8 1 1 1 1"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Neon Edges</span>
                                            <span className="text-[10px] text-gray-500">Glowing Lines</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feDisplacementMap in="SourceGraphic" in2="SourceGraphic" scale="20" xChannelSelector="R" yChannelSelector="B"/>`)}>
                                            <span className="font-bold">Glitch</span>
                                            <span className="text-[10px] text-gray-500">Offset Channels</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 6. ADVANCED ANALYSIS */}
                                <AccordionItem value="analysis" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Thermal & X-Ray
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="luminanceToAlpha"/><feComponentTransfer><feFuncR type="table" tableValues="0 0 1 1"/><feFuncG type="table" tableValues="0 1 1 0"/><feFuncB type="table" tableValues="1 0.5 0 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Thermal</span>
                                            <span className="text-[10px] text-gray-500">Heatmap Look</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="luminanceToAlpha"/><feComponentTransfer><feFuncR type="table" tableValues="0 1"/><feFuncG type="table" tableValues="0 1"/><feFuncB type="table" tableValues="0 1"/></feComponentTransfer><feComponentTransfer><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">X-Ray</span>
                                            <span className="text-[10px] text-gray-500">Inverted Luma</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 7. EXPERIMENTAL & STYLES */}
                                <AccordionItem value="experimental" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Experimental & Styles
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Blueprint</span>
                                            <span className="text-[10px] text-gray-500">Schematic Look</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="0.01 0.4" numOctaves="2" result="noise"/><feBlend in="SourceGraphic" in2="noise" mode="multiply"/>`)}>
                                            <span className="font-bold">Night Vision</span>
                                            <span className="text-[10px] text-gray-500">Green & Scanlines</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="erode" radius="2"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Ink Bleed</span>
                                            <span className="text-[10px] text-gray-500">High Contrast</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Cyberpunk</span>
                                            <span className="text-[10px] text-gray-500">Pink & Blue</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 8. ADVANCED CONVOLUTIONS (8 Options) */}
                                <AccordionItem value="convolutions" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Advanced Convolutions
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="5 5 5 -3 0 -3 -3 -3 -3"/>`)}>
                                            <span className="font-bold">Kirsch North</span>
                                            <span className="text-[10px] text-gray-500">Compass Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-3 -3 -3 -3 0 -3 5 5 5"/>`)}>
                                            <span className="font-bold">Kirsch South</span>
                                            <span className="text-[10px] text-gray-500">Compass Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="5 -3 -3 5 0 -3 5 -3 -3"/>`)}>
                                            <span className="font-bold">Kirsch East</span>
                                            <span className="text-[10px] text-gray-500">Compass Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-3 -3 5 -3 0 5 -3 -3 5"/>`)}>
                                            <span className="font-bold">Kirsch West</span>
                                            <span className="text-[10px] text-gray-500">Compass Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="2" kernelMatrix="1 0 0 -1"/>`)}>
                                            <span className="font-bold">Roberts Cross 1</span>
                                            <span className="text-[10px] text-gray-500">Diagonal Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="2" kernelMatrix="0 1 -1 0"/>`)}>
                                            <span className="font-bold">Roberts Cross 2</span>
                                            <span className="text-[10px] text-gray-500">Diagonal Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="1 1 1 1 1 1 1 1 1" divisor="9"/>`)}>
                                            <span className="font-bold">Box Blur</span>
                                            <span className="text-[10px] text-gray-500">Average 3x3</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="1 2 1 2 4 2 1 2 1" divisor="16"/>`)}>
                                            <span className="font-bold">Gaussian Blur</span>
                                            <span className="text-[10px] text-gray-500">Smooth 3x3</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 9. MORPHOLOGY PLUS (5 Options) */}
                                <AccordionItem value="morph_plus" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Morphology Plus
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="erode" radius="2" result="eroded"/><feMorphology in="eroded" operator="dilate" radius="2"/>`)}>
                                            <span className="font-bold">Open</span>
                                            <span className="text-[10px] text-gray-500">Remove Noise</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="dilate" radius="2" result="dilated"/><feMorphology in="dilated" operator="erode" radius="2"/>`)}>
                                            <span className="font-bold">Close</span>
                                            <span className="text-[10px] text-gray-500">Fill Holes</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="dilate" radius="2" result="dilated"/><feMorphology operator="erode" radius="2" result="eroded"/><feComposite in="dilated" in2="eroded" operator="out"/>`)}>
                                            <span className="font-bold">Gradient</span>
                                            <span className="text-[10px] text-gray-500">Edge Thickness</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="erode" radius="2" result="eroded"/><feMorphology in="eroded" operator="dilate" radius="2" result="open"/><feComposite in="SourceGraphic" in2="open" operator="out"/>`)}>
                                            <span className="font-bold">Top Hat</span>
                                            <span className="text-[10px] text-gray-500">Light Details</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feMorphology operator="dilate" radius="2" result="dilated"/><feMorphology in="dilated" operator="erode" radius="2" result="close"/><feComposite in="close" in2="SourceGraphic" operator="out"/>`)}>
                                            <span className="font-bold">Black Hat</span>
                                            <span className="text-[10px] text-gray-500">Dark Details</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 11. CHANNEL SURFERS (10 Options) */}
                                <AccordionItem value="channels" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Channel Surfers
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 1 0 0 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Swap R-G</span>
                                            <span className="text-[10px] text-gray-500">Red &harr; Green</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 1 0 0 0 1 0 0 0 1 0 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Swap R-B</span>
                                            <span className="text-[10px] text-gray-500">Red &harr; Blue</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 0 1 0 0 0 1 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Swap G-B</span>
                                            <span className="text-[10px] text-gray-500">Green &harr; Blue</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncG type="discrete" tableValues="0"/><feFuncB type="discrete" tableValues="0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Mono Red</span>
                                            <span className="text-[10px] text-gray-500">Red Channel Only</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0"/><feFuncB type="discrete" tableValues="0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Mono Green</span>
                                            <span className="text-[10px] text-gray-500">Green Channel Only</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0"/><feFuncG type="discrete" tableValues="0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Mono Blue</span>
                                            <span className="text-[10px] text-gray-500">Blue Channel Only</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 1 1 0 0 0 1 1 0 0 0 1 1 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Cyan Only</span>
                                            <span className="text-[10px] text-gray-500">G+B Channels</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 1 0 0 1 0 1 0 0 1 0 1 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Magenta Only</span>
                                            <span className="text-[10px] text-gray-500">R+B Channels</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 1 0 0 0 1 1 0 0 0 1 1 0 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Yellow Only</span>
                                            <span className="text-[10px] text-gray-500">R+G Channels</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="luminanceToAlpha"/><feComponentTransfer><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Luma Invert</span>
                                            <span className="text-[10px] text-gray-500">Dark to Light</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 10. CINEMA GRADES & PATTERNS */}
                                <AccordionItem value="cinema" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Cinema & Patterns
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1.912 -0.532 -0.288 0 0 -0.302 1.713 -0.344 0 0 -0.231 -0.569 1.932 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Technicolor</span>
                                            <span className="text-[10px] text-gray-500">Vibrant 2-Strip</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1.128 -0.396 -0.039 0 63 -0.164 1.087 -0.164 0 63 -0.164 -0.396 1.250 0 63 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Kodachrome</span>
                                            <span className="text-[10px] text-gray-500">Classic Film</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1.438 -0.062 -0.062 0 0 -0.122 1.378 -0.122 0 0 -0.016 -0.016 1.483 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Polaroid</span>
                                            <span className="text-[10px] text-gray-500">Instant Look</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 -0.5 1.5 0 0 0 -0.5 -0.5 2 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Teal & Orange</span>
                                            <span className="text-[10px] text-gray-500">Blockbuster</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="1 0"/><feFuncG type="discrete" tableValues="1 0"/><feFuncB type="discrete" tableValues="1 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Sketch</span>
                                            <span className="text-[10px] text-gray-500">Pencil Line</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feGaussianBlur stdDeviation="2" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="out" result="edge"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Chalk</span>
                                            <span className="text-[10px] text-gray-500">Rough Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0 0.349 0.686 0.168 0 0 0.272 0.534 0.131 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Sepia Matrix</span>
                                            <span className="text-[10px] text-gray-500">Old Photo</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.9 0 0 0 0 0 0.9 0 0 0 0 0 0.7 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Vintage</span>
                                            <span className="text-[10px] text-gray-500">Faded Look</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 12. RETRO & GLITCH (10 Options) */}
                                <AccordionItem value="retro" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Retro & Glitch
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1 0 1"/><feFuncG type="discrete" tableValues="0 1 0 1"/><feFuncB type="discrete" tableValues="0 1 0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">CGA Type 1</span>
                                            <span className="text-[10px] text-gray-500">Mag/Cyan/W/B</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1 1 0"/><feFuncG type="discrete" tableValues="0 0 1 0"/><feFuncB type="discrete" tableValues="0 0 0 0"/></feComponentTransfer>`)}>
                                            <span className="font-bold">CGA Type 2</span>
                                            <span className="text-[10px] text-gray-500">Red/Green/Brown</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0.05 0.2 0.5 0.9"/><feFuncG type="table" tableValues="0.2 0.35 0.65 1"/><feFuncB type="table" tableValues="0.05 0.1 0.2 0.2"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Gameboy</span>
                                            <span className="text-[10px] text-gray-500">4-Color Green</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.1 0.01" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G"/>`)}>
                                            <span className="font-bold">VHS Wobble</span>
                                            <span className="text-[10px] text-gray-500">Tracking Error</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feDisplacementMap in="SourceGraphic" in2="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="B"/><feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0.5 0"/>`)}>
                                            <span className="font-bold">Chromatic</span>
                                            <span className="text-[10px] text-gray-500">Color Separation</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" result="noise"/><feComposite in="SourceGraphic" in2="noise" operator="in"/>`)}>
                                            <span className="font-bold">Signal Loss</span>
                                            <span className="text-[10px] text-gray-500">Static Interference</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="discrete" tableValues="0 0.25 0.5 0.75 1"/><feFuncG type="discrete" tableValues="0 0.25 0.5 0.75 1"/><feFuncB type="discrete" tableValues="0 0.25 0.5 0.75 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">8-Bit Gray</span>
                                            <span className="text-[10px] text-gray-500">Posterize 5Lv</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.05 0.5" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G"/>`)}>
                                            <span className="font-bold">Bad TV</span>
                                            <span className="text-[10px] text-gray-500">Heavy Distort</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feOffset in="SourceGraphic" dx="-5" dy="0" result="left"/><feOffset in="SourceGraphic" dx="5" dy="0" result="right"/><feBlend in="left" in2="right" mode="screen"/>`)}>
                                            <span className="font-bold">Double Vision</span>
                                            <span className="text-[10px] text-gray-500">Stereo 3D</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Hard Binary</span>
                                            <span className="text-[10px] text-gray-500">Pure B&W</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 13. TEXTURE & SURFACE (10 Options) */}
                                <AccordionItem value="texture" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Texture & Surface
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="4" result="noise"/><feDiffuseLighting in="noise" lightingColor="white" surfaceScale="2"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting><feComposite in="SourceGraphic" operator="arithmetic" k1="0" k2="1" k3="0.5" k4="0"/>`)}>
                                            <span className="font-bold">Rough Paper</span>
                                            <span className="text-[10px] text-gray-500">Textured Look</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="multiply"/>`)}>
                                            <span className="font-bold">Grit</span>
                                            <span className="text-[10px] text-gray-500">Fine Dust</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="5"/>`)}>
                                            <span className="font-bold">Frost Glass</span>
                                            <span className="text-[10px] text-gray-500">Cold Distort</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="3" result="noise"/><feComponentTransfer in="noise"><feFuncA type="discrete" tableValues="0 0.5 0 0.5"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/>`)}>
                                            <span className="font-bold">Canvas</span>
                                            <span className="text-[10px] text-gray-500">Fabric Weave</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.02 0.4" numOctaves="3" result="noise"/><feDiffuseLighting in="noise" surfaceScale="1"><feDistantLight azimuth="45" elevation="30"/></feDiffuseLighting><feComposite in="SourceGraphic" operator="arithmetic" k1="1" k2="0" k3="1" k4="0"/>`)}>
                                            <span className="font-bold">Brushed Metal</span>
                                            <span className="text-[10px] text-gray-500">Linear Texture</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise"/><feColorMatrix type="luminanceToAlpha" in="noise"/><feDiffuseLighting lightingColor="#d0d0d0" surfaceScale="2" diffuseConstant="1"><feDistantLight azimuth="45" elevation="45"/></feDiffuseLighting><feComposite in="SourceGraphic" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>`)}>
                                            <span className="font-bold">Stone Wall</span>
                                            <span className="text-[10px] text-gray-500">Bumpy Surface</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feGaussianBlur stdDeviation="3" result="blur"/><feMorphology operator="dilate" radius="1" in="blur"/><feComposite in="SourceGraphic" operator="over"/>`)}>
                                            <span className="font-bold">Watercolor</span>
                                            <span className="text-[10px] text-gray-500">Soft Bleed</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="turb"/><feDisplacementMap in="SourceGraphic" in2="turb" scale="20" xChannelSelector="R" yChannelSelector="G"/>`)}>
                                            <span className="font-bold">Liquid</span>
                                            <span className="text-[10px] text-gray-500">Fluid Distort</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0 0.349 0.686 0.168 0 0 0.272 0.534 0.131 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="3" result="noise"/><feComposite in="noise" operator="multiply"/>`)}>
                                            <span className="font-bold">Old Map</span>
                                            <span className="text-[10px] text-gray-500">Aged Paper</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="1" result="noise"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 50 -5"/><feComposite in="SourceGraphic" operator="out"/>`)}>
                                            <span className="font-bold">Cracked</span>
                                            <span className="text-[10px] text-gray-500">Broken Glass</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 14. ATMOSPHERIC (10 Options) */}
                                <AccordionItem value="atmospheric" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Atmospheric
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feGaussianBlur stdDeviation="3"/><feComponentTransfer><feFuncA type="table" tableValues="0 0.8"/></feComponentTransfer><feComposite in="SourceGraphic" operator="over"/>`)}>
                                            <span className="font-bold">Heavy Fog</span>
                                            <span className="text-[10px] text-gray-500">Low Visibility</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.4 0 0 0 0 0 0.8 0 0 0 0 0 0.9 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="10"/>`)}>
                                            <span className="font-bold">Underwater</span>
                                            <span className="text-[10px] text-gray-500">Teal & Ripple</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 -0.5" result="bright"/><feGaussianBlur in="bright" stdDeviation="4" result="blur"/><feComposite in="blur" in2="SourceGraphic" operator="arithmetic" k2="1" k3="1"/>`)}>
                                            <span className="font-bold">Soft Bloom</span>
                                            <span className="text-[10px] text-gray-500">Glowing Highlights</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feGaussianBlur stdDeviation="8" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="arithmetic" k2="1" k3="0.5"/>`)}>
                                            <span className="font-bold">Dreamy</span>
                                            <span className="text-[10px] text-gray-500">Soft Focus</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.01 0.05" numOctaves="2" result="turb"/><feDisplacementMap in="SourceGraphic" in2="turb" scale="10"/>`)}>
                                            <span className="font-bold">Heat Haze</span>
                                            <span className="text-[10px] text-gray-500">Hot Air Distortion</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.2 0 0 0 0 0 0.2 0 0 0 0 0 0.5 0 0 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Midnight</span>
                                            <span className="text-[10px] text-gray-500">Dark Blue Night</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1.2 0 0 0 0 0 1.1 0 0 0 0 0 0.8 0 0 0 0 0 1 0"/><feGaussianBlur stdDeviation="1"/>`)}>
                                            <span className="font-bold">Sunny Day</span>
                                            <span className="text-[10px] text-gray-500">Bright & Warm</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.3 0 0 0 0 0 0.6 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="0.2" numOctaves="2" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="lighter"/>`)}>
                                            <span className="font-bold">Deep Freeze</span>
                                            <span className="text-[10px] text-gray-500">Icy Overlay</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"/><feGaussianBlur stdDeviation="4"/>`)}>
                                            <span className="font-bold">Noir Mist</span>
                                            <span className="text-[10px] text-gray-500">B&W Blur</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="5" result="noise"/><feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.5 1.1" in="noise" result="clouds"/><feComposite in="clouds" in2="SourceGraphic" operator="screen"/>`)}>
                                            <span className="font-bold">Clouds</span>
                                            <span className="text-[10px] text-gray-500">Sky Overlay</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 15. SCI-FI & HIGH TECH (10 Options) */}
                                <AccordionItem value="scifi" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Sci-Fi & High Tech
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="in"/>`)}>
                                            <span className="font-bold">Matrix</span>
                                            <span className="text-[10px] text-gray-500">Digital Code</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 1 0"/><feMorphology operator="dilate" radius="1"/><feComposite in="SourceGraphic" operator="xor"/>`)}>
                                            <span className="font-bold">HUD</span>
                                            <span className="text-[10px] text-gray-500">Cyan Interface</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0.5 0"/><feTurbulence type="fractalNoise" baseFrequency="0 0.5" numOctaves="1" result="lines"/><feComposite in="lines" in2="SourceGraphic" operator="in"/>`)}>
                                            <span className="font-bold">Hologram</span>
                                            <span className="text-[10px] text-gray-500">Blue Projection</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.01 0.2" numOctaves="1" result="rain"/><feComposite in="rain" in2="SourceGraphic" operator="color-burn"/>`)}>
                                            <span className="font-bold">Digital Rain</span>
                                            <span className="text-[10px] text-gray-500">Vertical Stream</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.01" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G"/>`)}>
                                            <span className="font-bold">Data Mosh</span>
                                            <span className="text-[10px] text-gray-500">Heavy Glitch</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"/><feColorMatrix type="matrix" values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0"/>`)}>
                                            <span className="font-bold">Wireframe</span>
                                            <span className="text-[10px] text-gray-500">Inverted Edge</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="0 1 0 1"/><feFuncA type="linear" slope="1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Cyber Eye</span>
                                            <span className="text-[10px] text-gray-500">Red Vision</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feComponentTransfer><feFuncR type="discrete" tableValues="0 0.5"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 0.5"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Robot Vision</span>
                                            <span className="text-[10px] text-gray-500">Analyzer Mode</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="5"/><feComposite in="SourceGraphic" operator="xor"/>`)}>
                                            <span className="font-bold">System Fail</span>
                                            <span className="text-[10px] text-gray-500">Critical Error</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0 0 1 0 0 0 1 0 0 0 1 0 0 0 0 0 0 0 1 0"/><feContrast in="SourceGraphic" dy="-20"/><feBrightness in="SourceGraphic" dy="20"/>`)}>
                                            <span className="font-bold">Tech Noir</span>
                                            <span className="text-[10px] text-gray-500">Cool Neon</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="artistic" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Artistic & Noise
                                    </AccordionTrigger>
                                    <AccordionContent className="grid grid-cols-2 gap-2 pt-4">
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="turbulence"/><feDisplacementMap in2="turbulence" in="SourceGraphic" scale="20" xChannelSelector="R" yChannelSelector="G"/>`)}>
                                            <span className="font-bold">Distort</span>
                                            <span className="text-[10px] text-gray-500">Turbulence</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>`)}>
                                            <span className="font-bold">Static</span>
                                            <span className="text-[10px] text-gray-500">Pure Noise</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', `<feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer>`)}>
                                            <span className="font-bold">Binarize</span>
                                            <span className="text-[10px] text-gray-500">Black & White</span>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-3 bg-zinc-900 border-white/10 hover:bg-zinc-800 text-xs flex flex-col gap-1"
                                            onClick={() => updateFilter('svgContent', null as any)}>
                                            <span className="font-bold text-red-400">Clear CV</span>
                                            <span className="text-[10px] text-gray-500">Remove Filters</span>
                                        </Button>
                                    </AccordionContent>
                                </AccordionItem>

                            </Accordion>
                        </div>
                    )}

                    {/* ADJUST */}
                    {/* ADJUST with ACCORDION (30+ Options) */}
                    {activeTool === 'adjust' && (
                        <div className="h-[calc(100vh-180px)] overflow-y-auto [&::-webkit-scrollbar]:hidden pb-20">
                            <Accordion type="multiple" defaultValue={["essentials", "details"]} className="w-full space-y-4">

                                {/* 1. ESSENTIALS (8 options) */}
                                <AccordionItem value="essentials" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Essentials
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {[
                                            { label: 'Brightness', key: 'brightness', min: 0, max: 200 },
                                            { label: 'Contrast', key: 'contrast', min: 0, max: 200 },
                                            { label: 'Saturation', key: 'saturate', min: 0, max: 200 },
                                            { label: 'Hue Rotate', key: 'hue', min: 0, max: 360 },
                                            { label: 'Sepia', key: 'sepia', min: 0, max: 100 },
                                            { label: 'Grayscale', key: 'grayscale', min: 0, max: 100 },
                                            { label: 'Invert', key: 'invert', min: 0, max: 100 },
                                            { label: 'Opacity', key: 'opacity', min: 0, max: 100 },
                                        ].map((adj) => (
                                            <div key={adj.key} className="space-y-2">
                                                <div className="flex justify-between text-xs text-gray-400">
                                                    <span className="font-medium">{adj.label}</span>
                                                    <span className="font-mono text-[10px]">{filters[adj.key as keyof typeof filters]}</span>
                                                </div>
                                                <Slider
                                                    value={[filters[adj.key as keyof typeof filters] as number]}
                                                    min={adj.min}
                                                    max={adj.max}
                                                    step={1}
                                                    onValueChange={(v) => updateFilter(adj.key, v[0])}
                                                    className="py-2"
                                                />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 2. DETAILS & FX (3 options) */}
                                <AccordionItem value="details" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Details & FX
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {[
                                            { label: 'Blur', key: 'blur', min: 0, max: 20 },
                                            { label: 'Vignette', key: 'vignette', min: 0, max: 100 },
                                            { label: 'Noise (Grain)', key: 'noise', min: 0, max: 100 },
                                        ].map((adj) => (
                                            <div key={adj.key} className="space-y-2">
                                                <div className="flex justify-between text-xs text-gray-400">
                                                    <span className="font-medium">{adj.label}</span>
                                                    <span className="font-mono text-[10px]">{filters[adj.key as keyof typeof filters]}</span>
                                                </div>
                                                <Slider
                                                    value={[filters[adj.key as keyof typeof filters] as number]}
                                                    min={adj.min}
                                                    max={adj.max}
                                                    onValueChange={(v) => updateFilter(adj.key, v[0])}
                                                    className="py-2"
                                                />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 3. TONE LEVELS (3) */}
                                <AccordionItem value="levels" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Tone Levels
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Gamma</span><span>{filters.gamma}</span></div>
                                            <Slider value={[filters.gamma]} min={0.1} max={3} step={0.1} onValueChange={([v]) => updateFilter('gamma', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Input Shadow</span><span>{filters.inputShadow}</span></div>
                                            <Slider value={[filters.inputShadow]} min={0} max={255} step={1} onValueChange={([v]) => updateFilter('inputShadow', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Input Highlight</span><span>{filters.inputHighlight}</span></div>
                                            <Slider value={[filters.inputHighlight]} min={0} max={255} step={1} onValueChange={([v]) => updateFilter('inputHighlight', v)} />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 5.5 ADVANCED CURVES & HDR (21) */}
                                <AccordionItem value="curvesHelper" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Parametric Curves
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-6 pt-4">
                                        {['Master', 'Red', 'Green', 'Blue'].map((c) => (
                                            <div key={c} className="space-y-2">
                                                <span className="text-[10px] uppercase font-bold text-gray-400">{c} Channel</span>
                                                {['Shadow', 'Dark', 'Light', 'Highlight'].map((region) => (
                                                    <div key={region} className="flex items-center gap-2">
                                                        <span className="text-[10px] w-12">{region}</span>
                                                        <Slider
                                                            value={[filters[`curve${c}${region}` as keyof typeof filters] as number]}
                                                            min={-100} max={100} step={1}
                                                            onValueChange={([v]) => updateFilter(`curve${c}${region}`, v)}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="hdr" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        HDR Toning
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        {[
                                            { k: 'hdrStrength', l: 'Strength' }, { k: 'hdrRadius', l: 'Radius' },
                                            { k: 'hdrDetail', l: 'Detail' }, { k: 'hdrHighlight', l: 'Balanced Light' },
                                            { k: 'hdrShadow', l: 'Balanced Dark' }
                                        ].map((i) => (
                                            <div key={i.k} className="space-y-1">
                                                <span className="text-[10px] uppercase text-gray-500">{i.l}</span>
                                                <Slider value={[filters[i.k as keyof typeof filters] as number]} min={0} max={100} onValueChange={([v]) => updateFilter(i.k, v)} />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 3.5 COLOR EQ (HSL) - 24 Sliders */}
                                <AccordionItem value="hsl" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Color EQ (HSL)
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-6 pt-4">
                                        {[
                                            { name: 'Red', h: 'hueRed', s: 'satRed', l: 'lumRed', color: 'text-red-500' },
                                            { name: 'Orange', h: 'hueOrange', s: 'satOrange', l: 'lumOrange', color: 'text-orange-500' },
                                            { name: 'Yellow', h: 'hueYellow', s: 'satYellow', l: 'lumYellow', color: 'text-yellow-500' },
                                            { name: 'Green', h: 'hueGreen', s: 'satGreen', l: 'lumGreen', color: 'text-green-500' },
                                            { name: 'Aqua', h: 'hueAqua', s: 'satAqua', l: 'lumAqua', color: 'text-cyan-500' },
                                            { name: 'Blue', h: 'hueBlue', s: 'satBlue', l: 'lumBlue', color: 'text-blue-500' },
                                            { name: 'Purple', h: 'huePurple', s: 'satPurple', l: 'lumPurple', color: 'text-purple-500' },
                                            { name: 'Magenta', h: 'hueMagenta', s: 'satMagenta', l: 'lumMagenta', color: 'text-pink-500' },
                                        ].map((c) => (
                                            <div key={c.name} className="space-y-2">
                                                <span className={`text-[10px] uppercase font-bold ${c.color}`}>{c.name}</span>
                                                <div className="grid grid-cols-[auto_1fr] gap-2 items-center">
                                                    <span className="text-[10px] text-gray-500 w-4">H</span>
                                                    <Slider value={[filters[c.h as keyof typeof filters] as number]} min={-180} max={180} step={1} onValueChange={([v]) => updateFilter(c.h, v)} />
                                                </div>
                                                <div className="grid grid-cols-[auto_1fr] gap-2 items-center">
                                                    <span className="text-[10px] text-gray-500 w-4">S</span>
                                                    <Slider value={[filters[c.s as keyof typeof filters] as number]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter(c.s, v)} />
                                                </div>
                                                <div className="grid grid-cols-[auto_1fr] gap-2 items-center">
                                                    <span className="text-[10px] text-gray-500 w-4">L</span>
                                                    <Slider value={[filters[c.l as keyof typeof filters] as number]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter(c.l, v)} />
                                                </div>
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 3.6 SELECTIVE COLOR (CMYK) - 36 Sliders */}
                                <AccordionItem value="selective" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Selective Color
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-6 pt-4">
                                        {[
                                            { name: 'Reds', id: 'scRed' }, { name: 'Yellows', id: 'scYellow' },
                                            { name: 'Greens', id: 'scGreen' }, { name: 'Cyans', id: 'scCyan' },
                                            { name: 'Blues', id: 'scBlue' }, { name: 'Magentas', id: 'scMagenta' },
                                            { name: 'Whites', id: 'scWhite' }, { name: 'Neutrals', id: 'scNeutral' },
                                            { name: 'Blacks', id: 'scBlack' }
                                        ].map((color) => (
                                            <div key={color.name} className="space-y-3 pb-3 border-b border-white/5 last:border-0">
                                                <p className="text-xs font-bold uppercase text-gray-400">{color.name}</p>
                                                {['Cyan', 'Magenta', 'Yellow', 'Black'].map((ch) => (
                                                    <div key={ch} className="grid grid-cols-[auto_1fr] gap-2 items-center">
                                                        <span className="text-[10px] text-gray-500 w-3">{ch[0]}</span>
                                                        <Slider
                                                            value={[filters[`${color.id}${ch}` as keyof typeof filters] as number]}
                                                            min={-100} max={100} step={1}
                                                            onValueChange={([v]) => updateFilter(`${color.id}${ch}`, v)}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 4. COLOR BALANCE & WB (11) */}
                                <AccordionItem value="balance" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Color Balance
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        <div className="space-y-2 border-b border-white/10 pb-4">
                                            <span className="text-[10px] text-gray-500 font-bold uppercase">White Balance</span>
                                            <div className="space-y-2 mt-2">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Temp</span><span>{filters.temperature}</span></div>
                                                <Slider value={[filters.temperature]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('temperature', v)} />
                                            </div>
                                            <div className="space-y-2 mt-2">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Tint</span><span>{filters.tint}</span></div>
                                                <Slider value={[filters.tint]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('tint', v)} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500 font-bold uppercase">Midtones Balance</span>
                                            <div className="space-y-2 mt-2">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Cyan - Red</span><span>{filters.cbMidtonesRed}</span></div>
                                                <Slider value={[filters.cbMidtonesRed]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('cbMidtonesRed', v)} />
                                            </div>
                                            <div className="space-y-2 mt-2">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Magenta - Green</span><span>{filters.cbMidtonesGreen}</span></div>
                                                <Slider value={[filters.cbMidtonesGreen]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('cbMidtonesGreen', v)} />
                                            </div>
                                            <div className="space-y-2 mt-2">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Yellow - Blue</span><span>{filters.cbMidtonesBlue}</span></div>
                                                <Slider value={[filters.cbMidtonesBlue]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('cbMidtonesBlue', v)} />
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 4.5 CALIBRATION (7) */}
                                <AccordionItem value="calibration" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Camera Calibration
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        <div className="space-y-1">
                                            <span className="text-[10px] uppercase font-bold text-gray-400">Shadows</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] w-8">Tint</span>
                                                <Slider value={[filters.calShadowTint]} min={-100} max={100} onValueChange={([v]) => updateFilter('calShadowTint', v)} />
                                            </div>
                                        </div>
                                        {['Red', 'Green', 'Blue'].map((c) => (
                                            <div key={c} className="space-y-2">
                                                <span className={`text-[10px] uppercase font-bold text-${c.toLowerCase()}-500`}>{c} Primary</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] w-8">Hue</span>
                                                    <Slider value={[filters[`cal${c}Hue` as keyof typeof filters] as number]} min={-100} max={100} onValueChange={([v]) => updateFilter(`cal${c}Hue`, v)} />
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] w-8">Sat</span>
                                                    <Slider value={[filters[`cal${c}Sat` as keyof typeof filters] as number]} min={-100} max={100} onValueChange={([v]) => updateFilter(`cal${c}Sat`, v)} />
                                                </div>
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 5. CHANNEL MIXER (9) */}
                                <AccordionItem value="mixer" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Channel Mixer
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {/* RED OUTPUT */}
                                        <div className="bg-red-500/5 p-3 rounded border border-red-500/10 space-y-3">
                                            <span className="text-[10px] text-red-300 font-bold uppercase">Red Output</span>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Red</span><span>{filters.channelRedRed}</span></div>
                                                <Slider value={[filters.channelRedRed]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelRedRed', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Green</span><span>{filters.channelRedGreen}</span></div>
                                                <Slider value={[filters.channelRedGreen]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelRedGreen', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Blue</span><span>{filters.channelRedBlue}</span></div>
                                                <Slider value={[filters.channelRedBlue]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelRedBlue', v)} />
                                            </div>
                                        </div>
                                        {/* GREEN OUTPUT */}
                                        <div className="bg-green-500/5 p-3 rounded border border-green-500/10 space-y-3">
                                            <span className="text-[10px] text-green-300 font-bold uppercase">Green Output</span>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Red</span><span>{filters.channelGreenRed}</span></div>
                                                <Slider value={[filters.channelGreenRed]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelGreenRed', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Green</span><span>{filters.channelGreenGreen}</span></div>
                                                <Slider value={[filters.channelGreenGreen]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelGreenGreen', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Blue</span><span>{filters.channelGreenBlue}</span></div>
                                                <Slider value={[filters.channelGreenBlue]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelGreenBlue', v)} />
                                            </div>
                                        </div>
                                        {/* BLUE OUTPUT */}
                                        <div className="bg-blue-500/5 p-3 rounded border border-blue-500/10 space-y-3">
                                            <span className="text-[10px] text-blue-300 font-bold uppercase">Blue Output</span>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Red</span><span>{filters.channelBlueRed}</span></div>
                                                <Slider value={[filters.channelBlueRed]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelBlueRed', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Green</span><span>{filters.channelBlueGreen}</span></div>
                                                <Slider value={[filters.channelBlueGreen]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelBlueGreen', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-xs text-gray-400"><span>Blue</span><span>{filters.channelBlueBlue}</span></div>
                                                <Slider value={[filters.channelBlueBlue]} min={-200} max={200} step={5} onValueChange={([v]) => updateFilter('channelBlueBlue', v)} />
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 6. PRESENCE & FX (5) */}
                                <AccordionItem value="presence" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Presence & Lens
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Sharpen (Unsharp)</span><span>{filters.sharpen}</span></div>
                                            <Slider value={[filters.sharpen]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('sharpen', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Chromatic Ab. (Red)</span><span>{filters.chromaticRed}</span></div>
                                            <Slider value={[filters.chromaticRed]} min={-20} max={20} step={1} onValueChange={([v]) => updateFilter('chromaticRed', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Chromatic Ab. (Blue)</span><span>{filters.chromaticBlue}</span></div>
                                            <Slider value={[filters.chromaticBlue]} min={-20} max={20} step={1} onValueChange={([v]) => updateFilter('chromaticBlue', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Grain Size</span><span>{filters.noiseSize}</span></div>
                                            <Slider value={[filters.noiseSize]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('noiseSize', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400"><span>Grain Roughness</span><span>{filters.noiseRoughness}</span></div>
                                            <Slider value={[filters.noiseRoughness]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('noiseRoughness', v)} />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="signal" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Signal Processing
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        {[
                                            { k: 'denoiseLuma', l: 'Lum. Noise Reduction' }, { k: 'denoiseColor', l: 'Color Noise Reduction' },
                                            { k: 'sharpenAmount', l: 'Sharpen Amount' }, { k: 'sharpenRadius', l: 'Sharpen Radius' },
                                            { k: 'sharpenMask', l: 'Sharpen Masking' }, { k: 'sharpenDetail', l: 'Sharpen Detail' }
                                        ].map((i) => (
                                            <div key={i.k} className="space-y-1">
                                                <span className="text-[10px] uppercase text-gray-500">{i.l}</span>
                                                <Slider value={[filters[i.k as keyof typeof filters] as number]} min={0} max={100} onValueChange={([v]) => updateFilter(i.k, v)} />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 7. SPECIAL FX (20) */}
                                <AccordionItem value="specialfx" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Special FX
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-6 pt-4">
                                        <div className="space-y-4">
                                            <span className="text-xs font-bold uppercase text-purple-400">Distortion & Glitch</span>
                                            {[
                                                { k: 'fxRipple', l: 'Ripple' }, { k: 'fxSwirl', l: 'Swirl' },
                                                { k: 'fxPixelateX', l: 'Pixelate X' }, { k: 'fxPixelateY', l: 'Pixelate Y' },
                                                { k: 'fxGlitchAmount', l: 'Glitch Amount' }, { k: 'fxGlitchSeed', l: 'Glitch Seed' },
                                                { k: 'fxMirror', l: 'Mirror' }, { k: 'fxKaleidoscope', l: 'Kaleidoscope' }
                                            ].map((i) => (
                                                <div key={i.k} className="space-y-1">
                                                    <span className="text-[10px] uppercase text-gray-500">{i.l}</span>
                                                    <Slider value={[filters[i.k as keyof typeof filters] as number]} min={0} max={100} onValueChange={([v]) => updateFilter(i.k, v)} />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-4 pt-4 border-t border-white/10">
                                            <span className="text-xs font-bold uppercase text-green-400">Stylize & Art</span>
                                            {[
                                                { k: 'fxPosterizeLevels', l: 'Posterize Levels' }, { k: 'fxSolarizeThreshold', l: 'Solarize Threshold' },
                                                { k: 'fxMosaicScale', l: 'Mosaic Scale' }, { k: 'fxEdgeStrength', l: 'Edge Strength' },
                                                { k: 'fxNeon', l: 'Neon Glow' }, { k: 'fxEmboss', l: 'Emboss' },
                                                { k: 'fxOilPaint', l: 'Oil Paint' }, { k: 'fxScanlines', l: 'Scanlines' },
                                                { k: 'fxHalftone', l: 'Halftone' }, { k: 'fxDots', l: 'Polka Dots' }
                                            ].map((i) => (
                                                <div key={i.k} className="space-y-1">
                                                    <span className="text-[10px] uppercase text-gray-500">{i.l}</span>
                                                    <Slider value={[filters[i.k as keyof typeof filters] as number]} min={0} max={100} onValueChange={([v]) => updateFilter(i.k, v)} />
                                                </div>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="geometry" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Geometry
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {/* Transform Quick Actions */}
                                        <div className="grid grid-cols-2 gap-2 mb-4">
                                            <Button variant="outline" onClick={onRotate} className="bg-transparent border-white/20 hover:bg-white/5 text-xs h-8">
                                                <RotateCw className="w-3 h-3 mr-2" /> Rotate 90°
                                            </Button>
                                            <div className="flex gap-1">
                                                <Button variant="outline" onClick={() => onFlip('h')} className="flex-1 bg-transparent border-white/20 hover:bg-white/5 px-0 h-8">
                                                    <FlipHorizontal className="w-3 h-3" />
                                                </Button>
                                                <Button variant="outline" onClick={() => onFlip('v')} className="flex-1 bg-transparent border-white/20 hover:bg-white/5 px-0 h-8">
                                                    <FlipVertical className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        </div>

                                        {[
                                            { label: 'Scale (%)', key: 'scale', min: 10, max: 200 },
                                            { label: 'Fine Rotate', key: 'rotateFine', min: -45, max: 45 },
                                            { label: 'Skew X', key: 'skewX', min: -45, max: 45 },
                                            { label: 'Skew Y', key: 'skewY', min: -45, max: 45 },
                                            { label: 'Perspective', key: 'perspective', min: 0, max: 1000 },
                                        ].map((adj) => (
                                            <div key={adj.key} className="space-y-2">
                                                <div className="flex justify-between text-xs text-gray-400">
                                                    <span className="font-medium">{adj.label}</span>
                                                    <span className="font-mono text-[10px]">{filters[adj.key as keyof typeof filters]}</span>
                                                </div>
                                                <Slider
                                                    value={[filters[adj.key as keyof typeof filters] as number]}
                                                    min={adj.min}
                                                    max={adj.max}
                                                    onValueChange={(v) => updateFilter(adj.key, v[0])}
                                                    className="py-2"
                                                />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 4. SHADOW (5 options) */}
                                <AccordionItem value="shadow" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Drop Shadow
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {/* Color Picker for Shadow */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span className="font-medium">Shadow Color</span>
                                                <span className="font-mono text-[10px]">{filters.shadowColor || '#000000'}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="w-8 h-8 rounded border border-white/20 overflow-hidden shrink-0">
                                                    <input
                                                        type="color"
                                                        value={filters.shadowColor || '#000000'}
                                                        onChange={(e) => setFilters(p => ({ ...p, shadowColor: e.target.value }))}
                                                        className="w-full h-full p-0 border-0 cursor-pointer scale-150"
                                                    />
                                                </div>
                                                <Input
                                                    value={filters.shadowColor || '#000000'}
                                                    onChange={(e) => setFilters(p => ({ ...p, shadowColor: e.target.value }))}
                                                    className="h-8 text-xs bg-zinc-900 border-white/10"
                                                />
                                            </div>
                                        </div>

                                        {[
                                            { label: 'Opacity', key: 'shadowOpacity', min: 0, max: 100 },
                                            { label: 'Blur', key: 'shadowBlur', min: 0, max: 100 },
                                            { label: 'Offset X', key: 'shadowOffsetX', min: -100, max: 100 },
                                            { label: 'Offset Y', key: 'shadowOffsetY', min: -100, max: 100 },
                                        ].map((adj) => (
                                            <div key={adj.key} className="space-y-2">
                                                <div className="flex justify-between text-xs text-gray-400">
                                                    <span className="font-medium">{adj.label}</span>
                                                    <span className="font-mono text-[10px]">{filters[adj.key as keyof typeof filters]}</span>
                                                </div>
                                                <Slider
                                                    value={[filters[adj.key as keyof typeof filters] as number]}
                                                    min={adj.min}
                                                    max={adj.max}
                                                    onValueChange={(v) => updateFilter(adj.key, v[0])}
                                                    className="py-2"
                                                />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* 5. FRAME (3 options) */}
                                <AccordionItem value="frame" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Frame & Border
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {/* Color Picker for Border */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span className="font-medium">Border Color</span>
                                                <span className="font-mono text-[10px]">{filters.borderColor || '#ffffff'}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="w-8 h-8 rounded border border-white/20 overflow-hidden shrink-0">
                                                    <input
                                                        type="color"
                                                        value={filters.borderColor || '#ffffff'}
                                                        onChange={(e) => setFilters(p => ({ ...p, borderColor: e.target.value }))}
                                                        className="w-full h-full p-0 border-0 cursor-pointer scale-150"
                                                    />
                                                </div>
                                                <Input
                                                    value={filters.borderColor || '#ffffff'}
                                                    onChange={(e) => setFilters(p => ({ ...p, borderColor: e.target.value }))}
                                                    className="h-8 text-xs bg-zinc-900 border-white/10"
                                                />
                                            </div>
                                        </div>

                                        {[
                                            { label: 'Corner Radius', key: 'borderRadius', min: 0, max: 50 },
                                            { label: 'Border Width', key: 'borderWidth', min: 0, max: 50 },
                                        ].map((adj) => (
                                            <div key={adj.key} className="space-y-2">
                                                <div className="flex justify-between text-xs text-gray-400">
                                                    <span className="font-medium">{adj.label}</span>
                                                    <span className="font-mono text-[10px]">{filters[adj.key as keyof typeof filters]}</span>
                                                </div>
                                                <Slider
                                                    value={[filters[adj.key as keyof typeof filters] as number]}
                                                    min={adj.min}
                                                    max={adj.max}
                                                    onValueChange={(v) => updateFilter(adj.key, v[0])}
                                                    className="py-2"
                                                />
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* EMBEDDED BACKGROUND STUDIO */}
                                <AccordionItem value="background-studio" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Background Studio <span className="ml-2 text-[10px] bg-green-600 text-white px-1.5 py-0.5 rounded-full animate-pulse">NEW</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-0">
                                        <VisionBackground filters={filters} updateFilter={updateFilter} embed={true} />
                                    </AccordionContent>
                                </AccordionItem>

                                {/* EMBEDDED SMART VISION */}
                                <AccordionItem value="smart-vision-embedded" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Smart Vision Tools <span className="ml-2 text-[10px] bg-purple-600 text-white px-1.5 py-0.5 rounded-full animate-pulse">NEW</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-0">
                                        <VisionSmart filters={filters} updateFilter={updateFilter} embed={true} />
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="creative" className="border-b border-white/10">
                                    <AccordionTrigger className="text-sm font-semibold text-gray-200 hover:text-white hover:no-underline">
                                        Creative & Retouch <span className="ml-2 text-[10px] bg-purple-600 text-white px-1.5 py-0.5 rounded-full animate-pulse">✨ NEW</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-5 pt-4">
                                        {/* Selective */}
                                        <div className="space-y-3 pb-4 border-b border-white/10">
                                            <span className="text-xs font-bold uppercase text-blue-400">Selective (Radial)</span>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">X Position</span><Slider value={[filters.selRadialX]} min={0} max={100} onValueChange={([v]) => updateFilter('selRadialX', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Y Position</span><Slider value={[filters.selRadialY]} min={0} max={100} onValueChange={([v]) => updateFilter('selRadialY', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Radius</span><Slider value={[filters.selRadialRadiusX]} min={0} max={100} onValueChange={([v]) => updateFilter('selRadialRadiusX', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Feather</span><Slider value={[filters.selRadialFeather]} min={0} max={50} onValueChange={([v]) => updateFilter('selRadialFeather', v)} /></div>
                                            </div>
                                            <div className="space-y-2 pt-2">
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Adj. Brightness</span><Slider value={[filters.selAdjustBrightness]} min={-100} max={100} onValueChange={([v]) => updateFilter('selAdjustBrightness', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Adj. Saturation</span><Slider value={[filters.selAdjustSaturation]} min={-100} max={100} onValueChange={([v]) => updateFilter('selAdjustSaturation', v)} /></div>
                                            </div>
                                        </div>

                                        {/* Healing */}
                                        <div className="space-y-3 pb-4 border-b border-white/10">
                                            <span className="text-xs font-bold uppercase text-pink-400">Healing & Blur</span>
                                            <div className="space-y-1">
                                                <span className="text-[10px] text-gray-500">Spot Heal / Blur Amount</span>
                                                <Slider value={[filters.healingBlur]} min={0} max={20} onValueChange={([v]) => updateFilter('healingBlur', v)} />
                                            </div>
                                            <p className="text-[10px] text-gray-600 italic">Use brush to paint mask (coming soon). Applies global blur for now.</p>
                                        </div>

                                        {/* Face */}
                                        <div className="space-y-3 pb-4 border-b border-white/10">
                                            <span className="text-xs font-bold uppercase text-yellow-400">Head Pose & Face</span>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Tilt X</span><Slider value={[filters.faceTiltX]} min={-20} max={20} onValueChange={([v]) => updateFilter('faceTiltX', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Tilt Y</span><Slider value={[filters.faceTiltY]} min={-20} max={20} onValueChange={([v]) => updateFilter('faceTiltY', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Smile</span><Slider value={[filters.faceSmile]} min={-50} max={50} onValueChange={([v]) => updateFilter('faceSmile', v)} /></div>
                                                <div className="space-y-1"><span className="text-[10px] text-gray-500">Slim</span><Slider value={[filters.faceSlim]} min={0} max={50} onValueChange={([v]) => updateFilter('faceSlim', v)} /></div>
                                            </div>
                                        </div>

                                        {/* Styles */}
                                        <div className="space-y-3">
                                            <span className="text-xs font-bold uppercase text-purple-400">Styles <span className="ml-1 text-[9px] bg-white/10 text-white px-1 rounded border border-white/20">RETRO / ATMOSPHERIC</span></span>
                                            <div className="space-y-1">
                                                <span className="text-[10px] text-gray-500">Vintage Scratches</span>
                                                <Slider value={[filters.vintageScratches]} min={0} max={100} onValueChange={([v]) => updateFilter('vintageScratches', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[10px] text-gray-500">Light Leaks</span>
                                                <Slider value={[filters.vintageLightLeak]} min={0} max={100} onValueChange={([v]) => updateFilter('vintageLightLeak', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[10px] text-gray-500">Drama Strength</span>
                                                <Slider value={[filters.dramaStrength]} min={0} max={100} onValueChange={([v]) => updateFilter('dramaStrength', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <span className="text-[10px] text-gray-500">Noir Grain</span>
                                                <Slider value={[filters.noirLevel]} min={0} max={100} onValueChange={([v]) => updateFilter('noirLevel', v)} />
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                            </Accordion>
                        </div>
                    )}

                    {/* CROP & ROTATE */}
                    {activeTool === 'crop' && (
                        <div className="h-[calc(100vh-180px)] overflow-y-auto [&::-webkit-scrollbar]:hidden pb-20">
                            <div className="space-y-6">
                                {!isCropping ? (
                                    <Button
                                        onClick={onCropStart}
                                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold"
                                    >
                                        Start Cropping
                                    </Button>
                                ) : (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                                        <div className="flex gap-2">
                                            <Button onClick={onCropApply} size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                                                <Check className="w-4 h-4 mr-2" /> Apply
                                            </Button>
                                            <Button onClick={onCropCancel} size="sm" variant="secondary" className="flex-1">
                                                <X className="w-4 h-4 mr-2" /> Cancel
                                            </Button>
                                        </div>

                                        {/* Scale / Zoom Control */}
                                        <div className="pt-4 border-t border-white/10 space-y-3">
                                            <div className="flex justify-between items-center text-xs text-gray-400">
                                                <span className="font-bold uppercase">Image Zoom</span>
                                                <span className="font-mono">{Math.round((transform?.scale || 1) * 100)}%</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <ZoomIn className="w-4 h-4 text-gray-500" />
                                                <Slider
                                                    value={[(transform?.scale || 1) * 100]}
                                                    min={100}
                                                    max={300}
                                                    onValueChange={([v]) => setTransform?.(prev => ({ ...prev, scale: v / 100 }))}
                                                    className="flex-1"
                                                />
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-white/10">
                                            <label className="text-xs text-gray-400 font-bold uppercase mb-3 block">Ratios</label>
                                            <ScrollArea className="h-[300px] pr-2 crop-ratios-scroll">
                                                <style jsx>{`
                                                    .crop-ratios-scroll [data-radix-scroll-area-viewport] {
                                                        scrollbar-width: thin !important;
                                                        scrollbar-color: rgba(147, 51, 234, 0.5) rgba(255, 255, 255, 0.1) !important;
                                                    }
                                                    .crop-ratios-scroll [data-radix-scroll-area-viewport]::-webkit-scrollbar {
                                                        display: block !important;
                                                        width: 8px !important;
                                                    }
                                                    .crop-ratios-scroll [data-radix-scroll-area-viewport]::-webkit-scrollbar-track {
                                                        background: rgba(255, 255, 255, 0.05) !important;
                                                    }
                                                    .crop-ratios-scroll [data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb {
                                                        background: rgba(147, 51, 234, 0.5) !important;
                                                    }
                                                    .crop-ratios-scroll [data-radix-scroll-area-viewport]::-webkit-scrollbar-thumb:hover {
                                                        background: rgba(147, 51, 234, 0.7) !important;
                                                    }
                                                `}</style>
                                                <div className="grid grid-cols-3 gap-2">
                                                    {cropOptions.map((opt) => (
                                                        <button
                                                            key={opt.label}
                                                            onClick={() => {
                                                                if (setAspectRatio && setIsCircular) {
                                                                    setAspectRatio(opt.aspect);
                                                                    setIsCircular(!!opt.isCircular);
                                                                }
                                                            }}
                                                            className={`p-2 rounded-md border text-xs flex flex-col items-center gap-2 transition-all ${(isCircular && opt.label === 'Circle') || (!isCircular && aspectRatio === opt.aspect)
                                                                ? 'border-purple-500 bg-purple-500/20 text-purple-200'
                                                                : 'border-white/10 bg-zinc-900/50 hover:bg-zinc-800 text-gray-400 hover:text-white'
                                                                }`}
                                                        >
                                                            <div className={`w-6 h-6 border-2 border-current ${opt.isCircular ? 'rounded-full' : 'rounded-sm'}`}
                                                                style={{
                                                                    aspectRatio: opt.aspect || 1,
                                                                    maxHeight: '100%',
                                                                    maxWidth: '100%'
                                                                }}
                                                            />
                                                            {opt.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </ScrollArea>
                                        </div>
                                    </div>
                                )}

                                <hr className="border-white/10" />

                                <div className="space-y-4">
                                    <label className="text-xs text-gray-400 font-bold uppercase">Transform</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Button variant="outline" onClick={onRotate} className="bg-transparent border-white/20 hover:bg-white/5">
                                            <RotateCw className="w-4 h-4 mr-2" /> Rotate 90°
                                        </Button>
                                        <div className="flex gap-1">
                                            <Button variant="outline" onClick={() => onFlip('h')} className="flex-1 bg-transparent border-white/20 hover:bg-white/5 px-0">
                                                <FlipHorizontal className="w-4 h-4" />
                                            </Button>
                                            <Button variant="outline" onClick={() => onFlip('v')} className="flex-1 bg-transparent border-white/20 hover:bg-white/5 px-0">
                                                <FlipVertical className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>

                                {/* Fine Rotation */}
                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs text-gray-400 font-bold uppercase">Fine Rotation</label>
                                        <span className="text-xs text-purple-400 font-mono">{filters.rotateFine}°</span>
                                    </div>
                                    <Slider
                                        value={[filters.rotateFine]}
                                        min={-180}
                                        max={180}
                                        step={1}
                                        onValueChange={([v]) => updateFilter('rotateFine', v)}
                                    />
                                    <div className="grid grid-cols-4 gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => updateFilter('rotateFine', filters.rotateFine - 90)}
                                            className="bg-transparent border-white/20 hover:bg-white/5 text-[10px] h-7"
                                        >
                                            -90°
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => updateFilter('rotateFine', filters.rotateFine - 45)}
                                            className="bg-transparent border-white/20 hover:bg-white/5 text-[10px] h-7"
                                        >
                                            -45°
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => updateFilter('rotateFine', filters.rotateFine + 45)}
                                            className="bg-transparent border-white/20 hover:bg-white/5 text-[10px] h-7"
                                        >
                                            +45°
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => updateFilter('rotateFine', filters.rotateFine + 90)}
                                            className="bg-transparent border-white/20 hover:bg-white/5 text-[10px] h-7"
                                        >
                                            +90°
                                        </Button>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => updateFilter('rotateFine', 0)}
                                        className="w-full bg-transparent border-white/20 hover:bg-white/5 text-xs h-7"
                                    >
                                        Reset Rotation
                                    </Button>
                                </div>

                                {/* Perspective Section */}
                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <label className="text-xs text-gray-400 font-bold uppercase">Perspective</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Tilt X</span>
                                            <Slider value={[filters.perspTiltX]} min={-45} max={45} onValueChange={([v]) => updateFilter('perspTiltX', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Tilt Y</span>
                                            <Slider value={[filters.perspTiltY]} min={-45} max={45} onValueChange={([v]) => updateFilter('perspTiltY', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Pan X</span>
                                            <Slider value={[filters.perspPanX]} min={-100} max={100} onValueChange={([v]) => updateFilter('perspPanX', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Pan Y</span>
                                            <Slider value={[filters.perspPanY]} min={-100} max={100} onValueChange={([v]) => updateFilter('perspPanY', v)} />
                                        </div>
                                    </div>
                                </div>

                                {/* Expand Section */}
                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <label className="text-xs text-gray-400 font-bold uppercase">Expand</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Top</span>
                                            <Slider value={[filters.expandTop]} min={0} max={100} onValueChange={([v]) => updateFilter('expandTop', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Bottom</span>
                                            <Slider value={[filters.expandBottom]} min={0} max={100} onValueChange={([v]) => updateFilter('expandBottom', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Left</span>
                                            <Slider value={[filters.expandLeft]} min={0} max={100} onValueChange={([v]) => updateFilter('expandLeft', v)} />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] text-gray-500">Right</span>
                                            <Slider value={[filters.expandRight]} min={0} max={100} onValueChange={([v]) => updateFilter('expandRight', v)} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <span className="text-[10px] text-gray-500">Fill Type</span>
                                        <div className="flex gap-2">
                                            {['Black', 'White', 'Blur'].map(t => (
                                                <Button
                                                    key={t}
                                                    variant={filters.expandFillType === t.toLowerCase() ? 'secondary' : 'outline'}
                                                    size="sm"
                                                    onClick={() => updateFilter('expandFillType', t.toLowerCase())}
                                                    className="flex-1 text-[10px] h-6"
                                                >
                                                    {t}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Shape Crop Section */}
                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <label className="text-xs text-gray-400 font-bold uppercase">Shape Crop</label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[
                                            { id: 'none', icon: Square, label: 'None' },
                                            { id: 'heart', icon: Heart, label: 'Heart' },
                                            { id: 'star', icon: Star, label: 'Star' },
                                            { id: 'triangle', icon: Triangle, label: 'Triangle' },
                                            { id: 'diamond', icon: Component, label: 'Diamond' }, // Approximation
                                            { id: 'hexagon', icon: Hexagon, label: 'Hexagon' },
                                        ].map((s) => (
                                            <Button
                                                key={s.id}
                                                variant={filters.shapeMask === s.id ? 'default' : 'outline'}
                                                className={`h-16 flex flex-col gap-2 ${filters.shapeMask === s.id ? 'bg-purple-600 text-white' : 'bg-transparent border-white/20 text-gray-400 hover:text-white'}`}
                                                onClick={() => updateFilter('shapeMask', s.id)}
                                            >
                                                <s.icon className="w-5 h-5" />
                                                <span className="text-[10px]">{s.label}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                {/* Composition Guides Section */}
                                <div className="space-y-4 pt-4 border-t border-white/10">
                                    <label className="text-xs text-gray-400 font-bold uppercase">Composition Guides</label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[
                                            { id: 'none', label: 'None', icon: Square },
                                            { id: 'thirds', label: 'Thirds', icon: Grid3x3 },
                                            { id: 'golden', label: 'Golden', icon: LayoutTemplate },
                                            { id: 'spiral', label: 'Spiral', icon: Aperture },
                                            { id: 'center', label: 'Center', icon: Component },
                                        ].map((g) => (
                                            <Button
                                                key={g.id}
                                                variant={filters.cropGuide === g.id ? 'default' : 'outline'}
                                                className={`h-16 flex flex-col gap-2 ${filters.cropGuide === g.id ? 'bg-purple-600 text-white' : 'bg-transparent border-white/20 text-gray-400 hover:text-white'}`}
                                                onClick={() => updateFilter('cropGuide', g.id)}
                                            >
                                                <g.icon className="w-5 h-5" />
                                                <span className="text-[10px]">{g.label}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NEW EFFECTS SECTION */}
                    {activeTool === 'filters' && (
                        <div className="space-y-6 pt-6 border-t border-white/10 mt-6">
                            <label className="text-sm font-bold text-white uppercase tracking-wider">Unique Effects</label>

                            {/* Duotone */}
                            <Accordion type="single" collapsible>
                                <AccordionItem value="duotone" className="border-b border-white/10">
                                    <AccordionTrigger className="text-xs uppercase font-bold text-gray-400 hover:text-white">
                                        <div className="flex items-center gap-2">
                                            <Palette className="w-4 h-4" /> Duotone
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-400">Enable</span>
                                            <Button
                                                size="sm"
                                                variant={filters.duotoneEnabled ? 'default' : 'outline'}
                                                onClick={() => updateFilter('duotoneEnabled', !filters.duotoneEnabled)}
                                                className={filters.duotoneEnabled ? 'bg-purple-600' : ''}
                                            >
                                                {filters.duotoneEnabled ? 'On' : 'Off'}
                                            </Button>
                                        </div>
                                        {filters.duotoneEnabled && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <span className="text-[10px] text-gray-500 block">Highlight</span>
                                                    <input
                                                        type="color"
                                                        value={filters.duotoneHighlight}
                                                        onChange={(e) => updateFilter('duotoneHighlight', e.target.value)}
                                                        className="w-full h-8 rounded cursor-pointer bg-transparent border border-white/20"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <span className="text-[10px] text-gray-500 block">Shadow</span>
                                                    <input
                                                        type="color"
                                                        value={filters.duotoneShadow}
                                                        onChange={(e) => updateFilter('duotoneShadow', e.target.value)}
                                                        className="w-full h-8 rounded cursor-pointer bg-transparent border border-white/20"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </AccordionContent>
                                </AccordionItem>

                                {/* Creative Borders */}
                                <AccordionItem value="borders" className="border-b border-white/10">
                                    <AccordionTrigger className="text-xs uppercase font-bold text-gray-400 hover:text-white">
                                        <div className="flex items-center gap-2">
                                            <Frame className="w-4 h-4" /> Borders
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-4">
                                        <div className="grid grid-cols-3 gap-2">
                                            {['none', 'polaroid', 'film', 'glass', 'neon'].map((b) => (
                                                <Button
                                                    key={b}
                                                    variant={filters.borderStyle === b ? 'default' : 'outline'}
                                                    className={`h-10 text-[10px] capitalize ${filters.borderStyle === b ? 'bg-purple-600 text-white' : 'bg-transparent border-white/20 text-gray-400'}`}
                                                    onClick={() => updateFilter('borderStyle', b)}
                                                >
                                                    {b}
                                                </Button>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                                {/* Mirror Effects */}
                                <AccordionItem value="mirror" className="border-b-0">
                                    <AccordionTrigger className="text-xs uppercase font-bold text-gray-400 hover:text-white">
                                        <div className="flex items-center gap-2">
                                            <SplitSquareHorizontal className="w-4 h-4" /> Mirror FX
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-4">
                                        <div className="grid grid-cols-3 gap-2 leading-none">
                                            {[
                                                { id: 'none', label: 'None', icon: Square },
                                                { id: 'mirror-x', label: 'H-Flip', icon: FlipHorizontal },
                                                { id: 'mirror-y', label: 'V-Flip', icon: FlipVertical },
                                                { id: 'kaleidoscope', label: 'Kaleidoscope', icon: Columns },
                                            ].map((m) => (
                                                <Button
                                                    key={m.id}
                                                    variant={filters.mirrorType === m.id ? 'default' : 'outline'}
                                                    className={`h-14 flex flex-col gap-1 ${filters.mirrorType === m.id ? 'bg-purple-600 text-white' : 'bg-transparent border-white/20 text-gray-400'}`}
                                                    onClick={() => updateFilter('mirrorType', m.id)}
                                                >
                                                    <m.icon className="w-4 h-4" />
                                                    <span className="text-[9px]">{m.label}</span>
                                                </Button>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    )}

                    {/* NEW VISION TOOLS */}
                    {activeTool === 'background' && (
                        <VisionBackground filters={filters} updateFilter={updateFilter} />
                    )}
                    {activeTool === 'motion' && (
                        <VisionAnimations filters={filters} updateFilter={updateFilter} />
                    )}
                    {activeTool === 'zoom' && (
                        <div className="h-full overflow-y-auto no-scrollbar pb-10 pt-6">
                            <VisionZoom filters={filters} updateFilter={updateFilter} />
                            <div className="my-6 border-t border-white/10" />
                            <VisionMirror filters={filters} updateFilter={updateFilter} />
                        </div>
                    )}
                    {activeTool === 'smart' && (
                        <VisionSmart filters={filters} updateFilter={updateFilter} />
                    )}
                </div>
            </ScrollArea >
        </div >
    );
};
