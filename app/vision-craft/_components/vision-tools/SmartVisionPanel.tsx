"use client";
import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { type ImageFilters } from '../EditorCanvas';
import { useSmartVision } from '../../hooks/useSmartVision';
import { Loader2, ScanFace, ImagePlus, User, Palette, Crop, Eraser, Eye, Move, Spline, Sparkles, Layers, Sliders, Sun, Monitor, Type, LayoutTemplate } from 'lucide-react';
import { toast } from 'sonner';
import { VisionBackground, VisionSmart } from './VisionTools'; // Import new tools

interface SmartVisionPanelProps {
    filters: ImageFilters;
    setFilters: React.Dispatch<React.SetStateAction<ImageFilters>>;
    image: string | null;
    onImageUpdate: (newImage: string) => void;
    setCrop?: (crop: any) => void;
    onCropStart: () => void;
}

export const SmartVisionPanel = ({
    filters,
    setFilters,
    image,
    onImageUpdate,
    setCrop,
    onCropStart
}: SmartVisionPanelProps) => {

    const {
        isModelLoading,
        isProcessing,
        faceDetected,
        faces,
        loadModels,
        detectFaces,
        performBackgroundRemoval,
        error
    } = useSmartVision();

    const updateFilter = (key: keyof ImageFilters, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleFaceDetection = async () => {
        const imgElement = document.getElementById('vision-src-image') as HTMLImageElement;
        // Fallback to loading original image if simple element ref fails or isn't present
        if (image) {
            const img = new Image();
            img.src = image;
            img.crossOrigin = 'anonymous';
            await img.decode();

            toast.info("Detecting faces...");
            const detections = await detectFaces(img);

            if (detections.length > 0) {
                toast.success(`Found ${detections.length} face(s)!`);
            } else {
                toast.warning("No faces detected.");
            }
        } else {
            toast.error("No image found to process.");
        }
    };

    const handleFaceCrop = () => {
        if (!faceDetected || faces.length === 0) {
            toast.error("No faces detected. Run detection first.");
            return;
        }

        const face = faces[0];
        const box = face.box;
        const padding = box.width * 0.5;
        const x = Math.max(0, box.x - padding / 2);
        const y = Math.max(0, box.y - padding / 2);
        const width = box.width + padding;
        const height = box.height + padding;

        if (setCrop) {
            setCrop({ unit: 'px', x, y, width, height });
            onCropStart();
            toast.success("Cropped to face!");
        }
    };

    const handleRemoveBg = async () => {
        if (!image) return;
        toast.info("Removing background... This may take a moment.");
        const newUrl = await performBackgroundRemoval(image);
        if (newUrl) {
            onImageUpdate(newUrl);
            updateFilter('bgRemovalMethod', 'chroma'); // Just to flag change
            toast.success("Background removed!");
        } else {
            toast.error("Failed to remove background.");
        }
    };

    return (
        <div className="w-80 bg-[#0E0E10] border-l border-white/10 flex flex-col h-full animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-white/10">
                <h3 className="font-semibold text-lg text-white/90 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Smart Vision
                </h3>
                <p className="text-xs text-gray-400 mt-1">Advanced AI Tools</p>
            </div>

            <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
                <style jsx global>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: rgba(255, 255, 255, 0.05);
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: rgba(255, 255, 255, 0.2);
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: rgba(255, 255, 255, 0.3);
                    }
                `}</style>
                <div className="p-4 space-y-6">

                    {/* AI STATUS */}
                    <div className="p-3 rounded-lg bg-indigo-900/20 border border-indigo-500/20">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-semibold text-indigo-300">Face Intelligence</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${faceDetected ? 'bg-green-500/20 text-green-400' : 'bg-gray-800 text-gray-500'}`}>
                                {faceDetected ? 'Active' : 'Idle'}
                            </span>
                        </div>
                        <Button
                            variant="default"
                            className="w-full h-8 text-xs bg-indigo-600 hover:bg-indigo-700"
                            onClick={handleFaceDetection}
                            disabled={isProcessing || isModelLoading}
                        >
                            {(isProcessing || isModelLoading) ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <ScanFace className="w-3 h-3 mr-2" />}
                            {faceDetected ? 'Re-Scan Faces' : 'Detect Faces'}
                        </Button>
                        <Button variant="ghost" className="w-full mt-1 h-6 text-[10px] text-gray-400 hover:text-white" onClick={handleFaceCrop} disabled={!faceDetected}>
                            <Crop className="w-3 h-3 mr-1" /> Auto Crop to Face
                        </Button>
                    </div>

                    <Accordion type="single" collapsible defaultValue="skin" className="w-full space-y-2">

                        {/* 1. SKIN & FACE */}
                        <AccordionItem value="skin" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <User className="w-4 h-4 text-rose-400" />
                                    Skin & Face
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4 pt-2 pb-4 px-1">
                                <Button
                                    className={`w-full text-xs h-8 mb-2 ${filters.isHealing ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'}`}
                                    onClick={() => updateFilter('isHealing', !filters.isHealing)}
                                >
                                    {filters.isHealing ? 'Disable Touch Up Mode' : 'Enable Touch Up Mode'}
                                </Button>

                                {/* Skin Tone Adjustments (Fake via Temp/Tint/Sat for now) */}
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Skin Tone Warmth</span>
                                        <span>{filters.temperature}%</span>
                                    </div>
                                    <Slider value={[filters.temperature]} min={-100} max={100} step={1} onValueChange={([v]) => updateFilter('temperature', v)} />
                                </div>

                                {/* Smooth Skin */}
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Smooth Skin (Blur)</span>
                                        <span>{filters.healingBlur}px</span>
                                    </div>
                                    <Slider value={[filters.healingBlur]} min={0} max={10} step={0.5} onValueChange={([v]) => updateFilter('healingBlur', v)} />
                                </div>

                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <Button variant={filters.healingModeType === 'whiten' ? 'secondary' : 'outline'} className="text-[10px] h-8"
                                        onClick={() => { updateFilter('isHealing', true); updateFilter('healingMode', 'clone'); updateFilter('healingModeType', 'whiten'); toast.info("Paint on teeth to whiten"); }}>
                                        Toothy White
                                    </Button>
                                    <Button variant={filters.healingModeType === 'red-eye' ? 'secondary' : 'outline'} className="text-[10px] h-8"
                                        onClick={() => { updateFilter('isHealing', true); updateFilter('healingMode', 'clone'); updateFilter('healingModeType', 'red-eye'); toast.info("Tap red eyes to fix"); }}>
                                        Red Eye Fix
                                    </Button>
                                    <Button variant={filters.healingModeType === 'burn' ? 'secondary' : 'outline'} className="text-[10px] h-8"
                                        onClick={() => { updateFilter('isHealing', true); updateFilter('healingMode', 'clone'); updateFilter('healingModeType', 'burn'); toast.info("Paint eyebrows to darken"); }}>
                                        Eyebrow Dark
                                    </Button>
                                    <Button variant={filters.healingModeType === 'blur' ? 'secondary' : 'outline'} className="text-[10px] h-8"
                                        onClick={() => { updateFilter('isHealing', true); updateFilter('healingMode', 'clone'); updateFilter('healingModeType', 'blur'); toast.info("Paint wrinkles/neck to smooth"); }}>
                                        Wrinkle Smooth
                                    </Button>
                                    <Button variant={filters.healingModeType === 'clone' ? 'secondary' : 'outline'} className="col-span-2 text-[10px] h-8"
                                        onClick={() => { updateFilter('isHealing', true); updateFilter('healingMode', 'clone'); updateFilter('healingModeType', 'clone'); toast.info("Click defects to remove"); }}>
                                        Blemish / Dark Circle Remover
                                    </Button>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* 2. ADJUSTMENTS */}
                        <AccordionItem value="adjust" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <Sliders className="w-4 h-4 text-blue-400" />
                                    Main Adjustments
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4 pt-2 pb-4 px-1">
                                <div className="space-y-3">
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Brightness</span><span>{filters.brightness}</span></div>
                                        <Slider value={[filters.brightness]} min={0} max={200} step={1} onValueChange={([v]) => updateFilter('brightness', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Contrast</span><span>{filters.contrast}</span></div>
                                        <Slider value={[filters.contrast]} min={0} max={200} step={1} onValueChange={([v]) => updateFilter('contrast', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Saturation</span><span>{filters.saturate}</span></div>
                                        <Slider value={[filters.saturate]} min={0} max={200} step={1} onValueChange={([v]) => updateFilter('saturate', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Highlights</span><span>{filters.inputHighlight}</span></div>
                                        <Slider value={[filters.inputHighlight]} min={100} max={255} step={1} onValueChange={([v]) => updateFilter('inputHighlight', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Shadows</span><span>{filters.inputShadow}</span></div>
                                        <Slider value={[filters.inputShadow]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('inputShadow', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Sharpen Face</span><span>{filters.sharpen}</span></div>
                                        <Slider value={[filters.sharpen]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('sharpen', v)} />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-xs text-gray-400"><span>Color Correction (Hue)</span><span>{filters.hue}</span></div>
                                        <Slider value={[filters.hue]} min={0} max={360} step={1} onValueChange={([v]) => updateFilter('hue', v)} />
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* NEW: EMBEDDED SMART VISION TOOLS */}
                        <AccordionItem value="smart-vision-new" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <Sparkles className="w-4 h-4 text-purple-400" />
                                    Smart Focus & Enhance <span className="ml-2 text-[10px] bg-purple-600 text-white px-1.5 py-0.5 rounded-full animate-pulse">NEW</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pt-0 pb-2">
                                <VisionSmart filters={filters} updateFilter={(k, v) => updateFilter(k as keyof ImageFilters, v)} embed={true} />
                            </AccordionContent>
                        </AccordionItem>

                        {/* NEW: EMBEDDED BACKGROUND STUDIO */}
                        <AccordionItem value="background-studio-new" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <Layers className="w-4 h-4 text-green-400" />
                                    Background Library <span className="ml-2 text-[10px] bg-green-600 text-white px-1.5 py-0.5 rounded-full animate-pulse">NEW</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pt-0 pb-2">
                                <VisionBackground filters={filters} updateFilter={(k, v) => updateFilter(k as keyof ImageFilters, v)} embed={true} />
                            </AccordionContent>
                        </AccordionItem>


                        {/* 3. BACKGROUND (LEGACY - KEEPING FOR NOW OR MERGING?) */}
                        <AccordionItem value="background" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <ImagePlus className="w-4 h-4 text-emerald-400" />
                                    Background
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4 pt-2 pb-4 px-1">
                                <Button className="w-full text-xs bg-emerald-600 hover:bg-emerald-700 mb-2" onClick={handleRemoveBg} disabled={isProcessing}>
                                    {isProcessing ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <Eraser className="w-3 h-3 mr-2" />} Remove Background
                                </Button>

                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Blur Background</span>
                                        <span>{filters.bgBlurAmount}px</span>
                                    </div>
                                    <Slider value={[filters.bgBlurAmount]} min={0} max={50} step={1} onValueChange={([v]) => updateFilter('bgBlurAmount', v)} />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400 block">Background Color</label>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => {
                                            updateFilter('bgType', 'color');
                                            if (!filters.bgColor) updateFilter('bgColor', '#ffffff');
                                        }}>Solid</Button>
                                        <InputColor value={filters.bgColor || '#ffffff'} onChange={(v) => updateFilter('bgColor', v)} />
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* 4. UTILITIES & EXTRAS */}
                        <AccordionItem value="utils" className="border border-white/5 rounded-lg bg-zinc-900/50 px-2">
                            <AccordionTrigger className="hover:no-underline py-3 px-1">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <LayoutTemplate className="w-4 h-4 text-orange-400" />
                                    Frame & Utils
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-4 pt-2 pb-4 px-1">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400"><span>Zoom</span><span>{filters.zoomLevel}%</span></div>
                                    <Slider value={[filters.zoomLevel || 100]} min={50} max={200} step={10} onValueChange={([v]) => updateFilter('zoomLevel', v)} />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400"><span>Shadow Effect</span><span>{filters.shadowOpacity}%</span></div>
                                    <Slider value={[filters.shadowOpacity]} min={0} max={100} step={1} onValueChange={([v]) => updateFilter('shadowOpacity', v)} />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400"><span>Border Width</span><span>{filters.borderWidth}px</span></div>
                                    <Slider value={[filters.borderWidth]} min={0} max={50} step={1} onValueChange={([v]) => updateFilter('borderWidth', v)} />
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    <Button variant="outline" className={`text-[10px] h-8 ${filters.isComparing ? 'bg-blue-500/20 text-blue-400' : ''}`}
                                        onMouseDown={() => updateFilter('isComparing', true)}
                                        onMouseUp={() => updateFilter('isComparing', false)}
                                        onMouseLeave={() => updateFilter('isComparing', false)}
                                    >
                                        Compare (Hold)
                                    </Button>
                                    <Button variant="outline" className="text-[10px] h-8" onClick={() => localStorage.setItem('vision-preset', JSON.stringify(filters))}>
                                        Save Preset
                                    </Button>
                                    <Button variant="outline" className="text-[10px] h-8 col-span-2" disabled>
                                        Remove Metadata (Auto)
                                    </Button>
                                </div>
                                <Button variant="destructive" className="w-full h-8 text-xs mt-2" onClick={() => {
                                    setFilters(prev => ({
                                        ...prev,
                                        isComparing: false,
                                        brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0, invert: 0, hue: 0, blur: 0, opacity: 100,
                                        sharpen: 0, inputHighlight: 255, inputShadow: 0,
                                        bgBlurAmount: 0, bgType: 'color', bgColor: 'transparent', bgOverlayOpacity: 0,
                                        zoomLevel: 100, shadowOpacity: 0, borderWidth: 0,
                                        styleTransfer: 'none', relightIntensity: 0,
                                    }));
                                    toast.success("Edits reset");
                                }}>
                                    Reset Edits
                                </Button>
                            </AccordionContent>
                        </AccordionItem>

                    </Accordion>
                </div>
            </div>
        </div>
    );
};

const InputColor = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => (
    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
        <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 m-0 border-0 cursor-pointer"
        />
    </div>
);
