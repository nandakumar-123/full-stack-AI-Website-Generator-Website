"use client";
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Download, Loader2, Mic, Sparkles,
    Image as ImageIcon, Share2, Expand,
    RotateCcw, Maximize2, Wand2, Upload, Save, Zap, Type
} from "lucide-react";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import Header from "../_components/Header";
import { StudioSidebar, SidebarTool } from "./_components/StudioSidebar";
import { PromptBuilder } from "./_components/PromptBuilder";
import { useUser } from "@clerk/nextjs";
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

import { StudioEditor } from "./_components/StudioEditor";
import { PromptLibrary } from "./_components/PromptLibrary";

declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const ImageGeneratorPage = () => {
    const { user } = useUser();
    const [activeTool, setActiveTool] = useState<SidebarTool>('generate');

    // Core State
    const [prompt, setPrompt] = useState("");
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    // Limit State
    const [dailyCount, setDailyCount] = useState(0);
    const [optimizing, setOptimizing] = useState(false);
    const [isListening, setIsListening] = useState(false);

    const handleVoiceInput = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            toast.error("Voice input not supported in this browser.");
            return;
        }

        if (isListening) {
            // Stop logic is usually handled by the 'end' event or manual stop if instance was stored.
            // For simplicity in this functional component without persistent ref for recognition, we'll let it toggle visually 
            // or just restart. But ideally we should toggle.
            // Since we didn't store the recognition instance in a ref, we'll just handle "Start" here.
            // To properly toggle, we need a ref. Let's add it.
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            toast.info("Listening...");
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setPrompt(prev => prev ? `${prev} ${transcript}` : transcript);
        };

        recognition.onerror = (event: any) => {
            if (event.error === 'no-speech') {
                // Just stop listening silently or show info
                setIsListening(false);
                return;
            }
            if (event.error === 'aborted') {
                setIsListening(false);
                return;
            }

            console.error("Speech Error:", event.error);
            setIsListening(false);

            if (event.error === 'not-allowed') {
                toast.error("Microphone permission denied.");
            } else {
                toast.error("Voice input failed. Try again.");
            }
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    const [stickers, setStickers] = useState<{ id: number, emoji: string, x: number, y: number, size: number }[]>([]);
    const [selectedStickerId, setSelectedStickerId] = useState<number | null>(null);
    const [frame, setFrame] = useState<{ type: string, color: string } | null>(null);

    const [filters, setFilters] = useState({
        brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0, blur: 0, hue: 0, invert: 0,
        vignette: 0, noise: 0
    });

    const fetchDailyLimit = async () => {
        try {
            const res = await axios.get('/api/generate-image');
            if (res.data) {
                setDailyCount(res.data.dailyGenCount);
            }
        } catch (e) {
            console.error("Failed to fetch limit", e);
        }
    };

    useEffect(() => {
        fetchDailyLimit();
    }, []);

    // ... (existing handlers)

    const handleGenerate = async () => {
        if (!prompt) return;
        setLoading(true);
        try {
            const finalPrompt = prompt + (aspectRatio !== "1:1" && aspectRatio !== "Free" ? ` --aspect ${aspectRatio}` : "");

            const response = await axios.post("/api/generate-image", { prompt: finalPrompt });
            if (response.data.imageUrl) {
                setGeneratedImage(response.data.imageUrl);
                toast.success("Image generated!");
                handleReset(); // Reset edits
                fetchDailyLimit(); // Refresh limit
            }
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to generate.");
        } finally {
            setLoading(false);
        }
    };

    // ... (JSX)
    // <div className="p-4 border-b border-white/10 space-y-4">
    //     <div className="flex items-center justify-between">
    //         <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Prompt</h2>
    //         <div className="flex gap-2">
    //             <span className="text-xs text-purple-400 font-mono flex items-center gap-1">
    //                 <Zap className="w-3 h-3" />
    //                 {3 - dailyCount} / 3 Left
    //             </span>
    //         </div>
    //     </div>


    const [transform, setTransform] = useState({ rotate: 0, flipH: false, flipV: false });
    const [isCropping, setIsCropping] = useState(false);
    const [crop, setCrop] = useState<Crop>();
    const [aspectRatio, setAspectRatio] = useState("1:1");

    // Refs
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [textOverlay, setTextOverlay] = useState<{ text: string, color: string, size: number, x: number, y: number } | null>(null);

    // Helpers
    const getFilterString = () => {
        return `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) sepia(${filters.sepia}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) hue-rotate(${filters.hue}deg) invert(${filters.invert}%)`;
    };

    const getTransformString = () => {
        return `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1})`;
    };

    const handleReset = () => {
        setFilters({
            brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0, blur: 0, hue: 0, invert: 0,
            vignette: 0, noise: 0
        });
        setTransform({ rotate: 0, flipH: false, flipV: false });
        setTextOverlay(null);
        setStickers([]);
        setSelectedStickerId(null);
        setFrame(null);
        toast.info("All edits reset.");
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setGeneratedImage(event.target.result as string);
                    toast.success("Image uploaded! You can now edit it.");
                    setActiveTool('edit'); // Auto-switch to edit mode
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerUpload = () => fileInputRef.current?.click();

    // Prompt Optimization
    const handleOptimizePrompt = async () => {
        if (!prompt) {
            toast.error("Enter a basic prompt first!");
            return;
        }
        setOptimizing(true);
        try {
            const res = await axios.post('/api/enhance-prompt', { prompt });
            if (res.data.enhancedPrompt) {
                setPrompt(res.data.enhancedPrompt);
                toast.success("Prompt optimized with magic! ✨");
            }
        } catch (e) {
            toast.error("Failed to optimize prompt.");
        } finally {
            setOptimizing(false);
        }
    };

    const handleAppendPrompt = (text: string) => {
        setPrompt(prev => prev ? `${prev}, ${text}` : text);
        toast.info(`Style added! Click "Generate" to create a new image in this style.`, {
            action: {
                label: "Generate",
                onClick: () => handleGenerate()
            }
        });
    };

    const applyStyle = (style: { name: string, prompt: string }) => {
        // 1. Update Prompt for Generation
        handleAppendPrompt(style.prompt);

        // 2. Apply Instant Visual Filters (Approximation)
        let newFilters = { ...filters };

        switch (style.name) {
            case 'Cyberpunk':
                newFilters = { ...newFilters, saturate: 180, contrast: 120, brightness: 110, hue: 340, vignette: 40 };
                break;
            case 'Watercolor':
                newFilters = { ...newFilters, saturate: 140, contrast: 90, brightness: 115, blur: 0, vignette: 20 };
                break;
            case '3D Render':
                newFilters = { ...newFilters, contrast: 125, brightness: 105, saturate: 110, blur: 0 };
                break;
            case 'Anime':
                newFilters = { ...newFilters, saturate: 160, contrast: 110, brightness: 105 };
                break;
            case 'Oil Painting':
                newFilters = { ...newFilters, sepia: 30, contrast: 120, saturate: 130, vignette: 30 };
                break;
            case 'Pencil Sketch':
                newFilters = { ...newFilters, grayscale: 100, contrast: 140, brightness: 120 };
                break;
            case 'Pixel Art':
                newFilters = { ...newFilters, contrast: 130, saturate: 150, brightness: 110 };
                break;
            case 'Cinematic':
                newFilters = { ...newFilters, contrast: 120, brightness: 95, saturate: 110, vignette: 40, sepia: 20 };
                break;
            case 'Original':
                newFilters = { brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0, blur: 0, hue: 0, invert: 0, vignette: 0, noise: 0 };
                break;
        }

        setFilters(newFilters);
        if (style.name === 'Original') {
            toast.success("Restored original look!");
        } else {
            toast.success(`Applied ${style.name} visual style!`);
        }
    };



    const getProcessedCanvas = () => {
        if (!generatedImage || !imgRef.current) return null;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = imgRef.current;
        if (!ctx) return null;

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // 1. Draw Image with CSS Filters
        ctx.filter = getFilterString();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((transform.rotate * Math.PI) / 180);
        ctx.scale(transform.flipH ? -1 : 1, transform.flipV ? -1 : 1);
        ctx.translate(-canvas.width / 2, -canvas.height / 2);
        ctx.drawImage(img, 0, 0);

        // Reset transform for overlays
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.filter = 'none';

        // 2. Draw Vignette (Radial Gradient)
        if (filters.vignette > 0) {
            const radius = Math.max(canvas.width, canvas.height) * 0.8;
            const gradient = ctx.createRadialGradient(
                canvas.width / 2, canvas.height / 2, 0,
                canvas.width / 2, canvas.height / 2, radius
            );
            // Inner circle is transparent, outer is black with opacity based on vignette value
            gradient.addColorStop(0, 'rgba(0,0,0,0)');
            gradient.addColorStop(0.5, 'rgba(0,0,0,0)');
            gradient.addColorStop(1, `rgba(0,0,0,${filters.vignette / 100})`);

            ctx.fillStyle = gradient;
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // 3. Draw Noise (Overlay)
        if (filters.noise > 0) {
            const w = canvas.width;
            const h = canvas.height;
            const idata = ctx.getImageData(0, 0, w, h);
            const pixels = idata.data;
            const noiseStrength = filters.noise * 2.55;
            for (let i = 0; i < pixels.length; i += 4) {
                const n = (Math.random() - 0.5) * noiseStrength;
                pixels[i] = pixels[i] + n;     // R
                pixels[i + 1] = pixels[i + 1] + n; // G
                pixels[i + 2] = pixels[i + 2] + n; // B
            }
            ctx.putImageData(idata, 0, 0);
        }

        // 4. Draw Text Overlay
        if (textOverlay && textOverlay.text) {
            ctx.font = `bold ${textOverlay.size}px sans-serif`;
            ctx.fillStyle = textOverlay.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            // Simple positioning: Center or custom relative to canvas size
            // mapping x/y (0-100) to canvas coords
            const x = (textOverlay.x / 100) * canvas.width;
            const y = (textOverlay.y / 100) * canvas.height;

            ctx.shadowColor = 'black';
            ctx.shadowBlur = 4;
            ctx.fillText(textOverlay.text, x, y);
            ctx.shadowBlur = 0;
        }

        // 5. Draw Stickers
        stickers.forEach(sticker => {
            ctx.font = `${sticker.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const x = (sticker.x / 100) * canvas.width;
            const y = (sticker.y / 100) * canvas.height;
            ctx.fillText(sticker.emoji, x, y);
        });

        // 6. Draw Frame
        if (frame) {
            const borderSize = Math.max(canvas.width, canvas.height) * 0.05;
            ctx.lineWidth = borderSize;

            if (frame.type === 'neon') {
                ctx.strokeStyle = frame.color;
                ctx.shadowColor = frame.color;
                ctx.shadowBlur = 20;
                ctx.strokeRect(borderSize / 2, borderSize / 2, canvas.width - borderSize, canvas.height - borderSize);
                ctx.shadowBlur = 0;
            } else if (frame.type === 'vintage') {
                // Simple double border
                ctx.strokeStyle = '#3e2723'; // Dark brown
                ctx.strokeRect(borderSize / 2, borderSize / 2, canvas.width - borderSize, canvas.height - borderSize);
                ctx.lineWidth = borderSize / 3;
                ctx.strokeStyle = '#d7ccc8'; // Light beige
                ctx.strokeRect(borderSize, borderSize, canvas.width - borderSize * 2, canvas.height - borderSize * 2);
            } else if (frame.type === 'cyberpunk') {
                // Cyberpunk glitchy corners
                ctx.strokeStyle = '#00f3ff';
                ctx.lineWidth = borderSize / 2;
                ctx.strokeRect(borderSize, borderSize, canvas.width - borderSize * 2, canvas.height - borderSize * 2);

                ctx.strokeStyle = '#ff00ff';
                ctx.lineWidth = 4;
                const offset = 10;
                ctx.strokeRect(borderSize - offset, borderSize - offset, canvas.width - borderSize * 2 + offset * 2, canvas.height - borderSize * 2 + offset * 2);
            } else if (frame.type === 'polaroid') {
                // Polaroid style (thick bottom)
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height); // White bg

                // Draw image on top slightly smaller
                const margin = canvas.width * 0.05;
                const bottomMargin = canvas.height * 0.2; // Thick bottom

                // Re-draw image over the white rect
                // We need to re-execute image draw logic here, or better, change logic flow.
                // But for now, we'll draw a white border ON TOP of image, which might cut it.
                // Better approach: Draw borders that cover the edges.

                // Draw Top/Left/Right strips
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, margin); // Top
                ctx.fillRect(0, 0, margin, canvas.height); // Left
                ctx.fillRect(canvas.width - margin, 0, margin, canvas.height); // Right
                ctx.fillRect(0, canvas.height - bottomMargin, canvas.width, bottomMargin); // Bottom
            } else if (frame.type === 'cinema') {
                // Letterbox black bars
                ctx.fillStyle = '#000000';
                const barHeight = canvas.height * 0.12;
                ctx.fillRect(0, 0, canvas.width, barHeight); // Top
                ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight); // Bottom
            } else if (frame.type === 'gold') {
                // Gold elegant
                const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                gradient.addColorStop(0, '#bf953f');
                gradient.addColorStop(0.25, '#fcf6ba');
                gradient.addColorStop(0.5, '#b38728');
                gradient.addColorStop(0.75, '#fbf5b7');
                gradient.addColorStop(1, '#aa771c');

                ctx.strokeStyle = gradient;
                ctx.lineWidth = borderSize;
                ctx.strokeRect(borderSize / 2, borderSize / 2, canvas.width - borderSize, canvas.height - borderSize);

                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2;
                ctx.strokeRect(borderSize + 5, borderSize + 5, canvas.width - borderSize * 2 - 10, canvas.height - borderSize * 2 - 10);
            } else if (frame.type === 'silver') {
                // 3D Silver Bevel
                // Top
                ctx.fillStyle = '#e5e7eb'; // Lightest
                ctx.beginPath();
                ctx.moveTo(0, 0); ctx.lineTo(canvas.width, 0);
                ctx.lineTo(canvas.width - borderSize, borderSize); ctx.lineTo(borderSize, borderSize);
                ctx.fill();
                // Left
                ctx.fillStyle = '#d1d5db';
                ctx.beginPath();
                ctx.moveTo(0, 0); ctx.lineTo(borderSize, borderSize);
                ctx.lineTo(borderSize, canvas.height - borderSize); ctx.lineTo(0, canvas.height);
                ctx.fill();
                // Right
                ctx.fillStyle = '#9ca3af';
                ctx.beginPath();
                ctx.moveTo(canvas.width, 0); ctx.lineTo(canvas.width, canvas.height);
                ctx.lineTo(canvas.width - borderSize, canvas.height - borderSize); ctx.lineTo(canvas.width - borderSize, borderSize);
                ctx.fill();
                // Bottom
                ctx.fillStyle = '#6b7280'; // Darkest
                ctx.beginPath();
                ctx.moveTo(0, canvas.height); ctx.lineTo(canvas.width, canvas.height);
                ctx.lineTo(canvas.width - borderSize, canvas.height - borderSize); ctx.lineTo(borderSize, canvas.height - borderSize);
                ctx.fill();
            } else if (frame.type === 'wood') {
                // 3D Wood Bevel
                // Top
                ctx.fillStyle = '#8d6e63';
                ctx.beginPath();
                ctx.moveTo(0, 0); ctx.lineTo(canvas.width, 0);
                ctx.lineTo(canvas.width - borderSize, borderSize); ctx.lineTo(canvas.width - borderSize, borderSize); ctx.lineTo(borderSize, borderSize);
                ctx.fill();
                // Left
                ctx.fillStyle = '#795548';
                ctx.beginPath();
                ctx.moveTo(0, 0); ctx.lineTo(borderSize, borderSize);
                ctx.lineTo(borderSize, canvas.height - borderSize); ctx.lineTo(0, canvas.height);
                ctx.fill();
                // Right
                ctx.fillStyle = '#5d4037';
                ctx.beginPath();
                ctx.moveTo(canvas.width, 0); ctx.lineTo(canvas.width, canvas.height);
                ctx.lineTo(canvas.width - borderSize, canvas.height - borderSize); ctx.lineTo(canvas.width - borderSize, borderSize);
                ctx.fill();
                // Bottom
                ctx.fillStyle = '#4e342e';
                ctx.beginPath();
                ctx.moveTo(0, canvas.height); ctx.lineTo(canvas.width, canvas.height);
                ctx.lineTo(canvas.width - borderSize, canvas.height - borderSize); ctx.lineTo(borderSize, canvas.height - borderSize);
                ctx.fill();

                // Inner gold trim
                ctx.strokeStyle = '#ffb300';
                ctx.lineWidth = 2;
                ctx.strokeRect(borderSize, borderSize, canvas.width - borderSize * 2, canvas.height - borderSize * 2);
            } else {
                // Simple
                ctx.strokeStyle = frame.color;
                ctx.strokeRect(borderSize / 2, borderSize / 2, canvas.width - borderSize, canvas.height - borderSize);
            }
        }

        return canvas;
    };

    const handleDownload = async () => {
        const element = document.getElementById('studio-canvas');
        if (!element) {
            toast.error("Canvas element not found");
            return;
        }

        try {
            const { toPng } = await import('html-to-image');
            const dataUrl = await toPng(element, { quality: 1.0, pixelRatio: 2 });

            const link = document.createElement('a');
            link.download = `smart-studio-art-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
            toast.success("Image downloaded successfully!");
        } catch (error) {
            console.error("Download failed:", error);
            toast.error("Failed to download image.");
        }
    };

    const handleSaveToLibrary = async () => {
        const canvas = getProcessedCanvas();
        if (!canvas) return;

        const dataUrl = canvas.toDataURL('image/png');

        const toastId = toast.loading("Saving to Library...");
        try {
            await axios.post('/api/images', {
                imageUrl: dataUrl,
                prompt: prompt || "Saved Image",
                model: "Studio Edited"
            });
            toast.success("Saved to Library!", { id: toastId });
        } catch (error) {
            console.error(error);
            toast.error("Failed to save.", { id: toastId });
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#0a0a0f] text-white overflow-hidden font-sans selection:bg-purple-500/30">
            <Header />

            {/* Hidden Input for Uploads */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
                accept="image/*"
            />

            <div className="flex-1 flex overflow-hidden">
                {/* 1. Sidebar Tools */}
                <StudioSidebar activeTool={activeTool} setActiveTool={setActiveTool} />

                {/* 2. Main Workspace (Canvas) */}
                <div className="flex-1 relative flex items-center justify-center bg-[url('/grid-pattern.svg')] bg-center p-8">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none" />

                    <div className="relative z-10 max-w-4xl w-full aspect-square max-h-[80vh] flex items-center justify-center p-1 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm shadow-2xl shadow-black/50 overflow-hidden group">
                        {loading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-20 backdrop-blur-sm">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 blur-xl opacity-50 animate-pulse" />
                                    <Loader2 className="w-16 h-16 text-white relative animate-spin" />
                                </div>
                                <p className="mt-4 text-purple-200 font-medium animate-pulse">Dreaming up your image...</p>
                            </div>
                        )}

                        {!generatedImage ? (
                            <div className="text-center space-y-6 opacity-70">
                                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10 shadow-lg shadow-purple-500/10 animate-pulse">
                                    <ImageIcon className="w-10 h-10 text-purple-400" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Start Creating</p>
                                    <p className="text-sm text-gray-400 max-w-xs mx-auto">
                                        Generate art from text or upload an image to edit.
                                    </p>
                                </div>
                                <div className="flex gap-3 justify-center">
                                    <Button
                                        onClick={() => document.querySelector('textarea')?.focus()}
                                        variant="outline"
                                        className="bg-purple-500/10 border-purple-500/50 hover:bg-purple-500/20 text-purple-300"
                                    >
                                        <Wand2 className="w-4 h-4 mr-2" />
                                        Use AI Generator
                                    </Button>
                                    <Button
                                        onClick={triggerUpload}
                                        variant="outline"
                                        className="bg-blue-500/10 border-blue-500/50 hover:bg-blue-500/20 text-blue-300"
                                    >
                                        <Upload className="w-4 h-4 mr-2" />
                                        Upload Image
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div id="studio-canvas" className="relative w-full h-full flex items-center justify-center overflow-hidden">
                                {isCropping ? (
                                    <ReactCrop crop={crop} onChange={c => setCrop(c)} aspect={aspectRatio === '1:1' ? 1 : aspectRatio === '16:9' ? 16 / 9 : undefined}>
                                        <img
                                            ref={imgRef}
                                            src={generatedImage}
                                            alt="Editing"
                                            style={{ filter: getFilterString(), transform: getTransformString() }}
                                            className="max-w-full max-h-full object-contain"
                                        />
                                    </ReactCrop>
                                ) : (
                                    <>
                                        <img
                                            ref={imgRef}
                                            src={generatedImage}
                                            alt="Generated Art"
                                            style={{ filter: getFilterString(), transform: getTransformString() }}
                                            className="w-full h-full object-contain shadow-inner transition-all duration-300"
                                        />
                                        {/* Text Overlay Live Preview */}
                                        {textOverlay && textOverlay.text && (
                                            <div
                                                className="absolute pointer-events-none select-none"
                                                style={{
                                                    top: `${textOverlay.y}%`,
                                                    left: `${textOverlay.x}%`,
                                                    transform: 'translate(-50%, -50%)',
                                                    color: textOverlay.color,
                                                    fontSize: `${textOverlay.size}px`,
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                                    fontWeight: 'bold',
                                                    fontFamily: 'sans-serif'
                                                }}
                                            >
                                                {textOverlay.text}
                                            </div>
                                        )}
                                        {/* Stickers Live Preview */}
                                        {stickers.map(s => (
                                            <div
                                                key={s.id}
                                                className={`absolute select-none cursor-move transition-transform ${selectedStickerId === s.id ? 'ring-2 ring-blue-500 scale-110 drop-shadow-lg z-20' : 'hover:scale-110 z-10'}`}
                                                style={{
                                                    top: `${s.y}%`,
                                                    left: `${s.x}%`,
                                                    transform: 'translate(-50%, -50%)',
                                                    fontSize: `${s.size}px`,
                                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                                                }}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedStickerId(s.id);
                                                    setActiveTool('stickers'); // Switch to stickers tool to show controls
                                                    toast.info("Sticker selected. Adjust in sidebar.");
                                                }}
                                            >
                                                {s.emoji}
                                            </div>
                                        ))}

                                        {/* Frame Live Preview (Overlay) */}
                                        {frame && (
                                            <div
                                                className="absolute inset-0 pointer-events-none"
                                                style={{
                                                    boxShadow: frame.type === 'neon'
                                                        ? `inset 0 0 0 20px ${frame.color}, inset 0 0 40px ${frame.color}`
                                                        : frame.type === 'vintage'
                                                            ? `inset 0 0 0 20px #3e2723, inset 0 0 0 30px #d7ccc8`
                                                            : `inset 0 0 0 20px ${frame.color}`
                                                }}
                                            />
                                        )}
                                    </>
                                )}
                            </div>
                        )}

                        {/* Floating Actions on Image */}
                        {generatedImage && !loading && !isCropping && (
                            <div className="absolute bottom-6 right-6 flex gap-2 z-30">
                                {activeTool !== 'library' && (
                                    <>
                                        <Button
                                            onClick={triggerUpload}
                                            variant="secondary"
                                            className="rounded-full shadow-lg bg-blue-500/20 hover:bg-blue-500/30 backdrop-blur-md border border-blue-500/30 text-blue-200"
                                        >
                                            <Upload className="w-4 h-4 mr-2" /> Change Image
                                        </Button>
                                        <Button
                                            onClick={handleSaveToLibrary}
                                            variant="secondary"
                                            className="rounded-full shadow-lg bg-green-500/20 hover:bg-green-500/30 backdrop-blur-md border border-green-500/30 text-green-200"
                                        >
                                            <Save className="w-4 h-4 mr-2" /> Save to Library
                                        </Button>
                                    </>
                                )}
                                <Button
                                    onClick={handleDownload}
                                    variant="secondary"
                                    className="rounded-full shadow-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white"
                                >
                                    <Download className="w-4 h-4 mr-2" /> Download
                                </Button>
                                <Button
                                    variant="secondary"
                                    className="rounded-full shadow-lg bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white"
                                >
                                    <Share2 className="w-4 h-4 mr-2" /> Share
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 3. Right Panel (Prompt & Properties) */}
                <div className="w-96 border-l border-white/10 bg-black/60 backdrop-blur-xl h-full flex flex-col z-20">

                    {activeTool === 'generate' && (
                        <>
                            {/* Prompt Input Area */}
                            <div className="p-4 border-b border-white/10 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Prompt</h2>
                                    <div className="flex gap-2">
                                        <span className={`text-xs font-mono flex items-center gap-1 ${dailyCount >= 3 ? 'text-red-400' : 'text-purple-400'}`}>
                                            <Zap className="w-3 h-3" />
                                            {dailyCount} / 3 Used
                                        </span>
                                    </div>
                                </div>
                                <div className="relative group">
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        placeholder="Describe your dream image..."
                                        className="w-full h-24 bg-black/50 border border-white/10 rounded-xl p-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500/50 resize-none transition-all duration-300 group-hover:bg-black/70 font-medium leading-relaxed"
                                    />
                                    <div className="absolute bottom-2 right-2 flex gap-1">
                                        <button
                                            onClick={triggerUpload}
                                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                                            title="Upload Image"
                                        >
                                            <ImageIcon className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={handleVoiceInput}
                                            className={`p-1.5 rounded-lg transition-all duration-300 ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
                                            title="Voice to Text"
                                        >
                                            <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce' : ''}`} />
                                        </button>
                                    </div>
                                </div>

                                <Button
                                    onClick={handleGenerate}
                                    disabled={loading || !prompt}
                                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/25 border-0 rounded-xl py-6 font-semibold tracking-wide transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Wand2 className="w-5 h-5 mr-2" /> Generate Art
                                        </>
                                    )}
                                </Button>
                            </div>
                            <div className="flex-1 overflow-hidden bg-black/20">
                                <PromptBuilder
                                    onAppend={handleAppendPrompt}
                                    onOptimize={handleOptimizePrompt}
                                    isOptimizing={optimizing}
                                />
                            </div>
                        </>
                    )}

                    {activeTool === 'edit' && (
                        <div className="flex-1 overflow-hidden bg-black/20">
                            {generatedImage ? (
                                <StudioEditor
                                    filters={filters}
                                    setFilters={setFilters}
                                    onRotate={() => setTransform(prev => ({ ...prev, rotate: (prev.rotate + 90) % 360 }))}
                                    onFlip={(dir) => setTransform(prev => ({ ...prev, [dir === 'h' ? 'flipH' : 'flipV']: !prev[dir === 'h' ? 'flipH' : 'flipV'] }))}
                                    onReset={handleReset}
                                    isCropping={isCropping}
                                    onCropStart={() => setIsCropping(true)}
                                    onCropApply={() => {
                                        toast.success("Crop applied (visual only for now)");
                                        setIsCropping(false);
                                    }}
                                    aspectRatio={aspectRatio}
                                    setAspectRatio={setAspectRatio}
                                />
                            ) : (
                                <div className="p-6 text-center text-gray-500 flex flex-col items-center justify-center h-full">
                                    <Maximize2 className="w-10 h-10 mx-auto mb-4 opacity-50" />
                                    <p>Select an image to unlock editing tools</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTool === 'library' && (
                        <div className="flex-1 overflow-hidden bg-black/20">
                            <PromptLibrary onSelect={(item) => {
                                setGeneratedImage(item.imageUrl);
                                setPrompt(item.prompt);
                                setActiveTool('edit'); // Switch to edit on select
                            }} />
                        </div>
                    )}



                    {activeTool === 'styles' && (
                        <div className="flex-1 overflow-y-auto bg-black/20 p-6 space-y-6">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                                Art Styles
                            </h3>
                            <p className="text-xs text-gray-400 bg-white/5 p-3 rounded-lg border border-white/10">
                                ℹ️ <b>Updated:</b> Now applies an instant filter preview AND updates your prompt!
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { name: 'Original', prompt: '' },
                                    { name: 'Cyberpunk', prompt: 'cyberpunk style, neon lights, futuristic, high tech, highly detailed' },
                                    { name: 'Watercolor', prompt: 'watercolor painting, soft edges, pastel colors, artistic, dreamy' },
                                    { name: '3D Render', prompt: '3d render, blender, octave render, high quality, realistic textures 8k' },
                                    { name: 'Anime', prompt: 'anime style, studio ghibli, vibrant colors, detailed background' },
                                    { name: 'Oil Painting', prompt: 'oil painting on canvas, textures, impasto, masterpiece' },
                                    { name: 'Pencil Sketch', prompt: 'pencil sketch, graphite, shading, rough lines, artistic' },
                                    { name: 'Pixel Art', prompt: 'pixel art, 8-bit, retro game, low res, blocky, vibrant' },
                                    { name: 'Cinematic', prompt: 'cinematic lighting, movie scene, 8k, photorealistic, shallow depth of field, dramatic' },
                                ].map(style => (
                                    <Button
                                        key={style.name}
                                        variant="outline"
                                        className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 hover:border-yellow-500/50"
                                        onClick={() => applyStyle(style)}
                                    >
                                        <Sparkles className="w-5 h-5 text-yellow-500 mb-1" />
                                        <span className="text-xs font-medium text-gray-200">{style.name}</span>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTool === 'text' && (
                        <div className="flex-1 overflow-y-auto bg-black/20 p-6 space-y-6">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Text Overlay
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-gray-400 mb-2 block">Text Content</label>
                                    <input
                                        type="text"
                                        value={textOverlay?.text || ''}
                                        onChange={(e) => setTextOverlay(prev => ({
                                            text: e.target.value,
                                            x: prev?.x || 50,
                                            y: prev?.y || 50,
                                            size: prev?.size || 40,
                                            color: prev?.color || '#ffffff'
                                        }))}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg p-2 text-white"
                                        placeholder="Enter text..."
                                    />
                                </div>

                                {textOverlay?.text ? (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-2">
                                            <div>
                                                <label className="text-xs text-gray-400 mb-2 block">Color</label>
                                                <input
                                                    type="color"
                                                    value={textOverlay?.color || '#ffffff'}
                                                    onChange={(e) => setTextOverlay(prev => prev ? { ...prev, color: e.target.value } : null)}
                                                    className="w-full h-10 rounded cursor-pointer bg-transparent"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-400 mb-2 block">Size: {textOverlay?.size || 40}px</label>
                                                <input
                                                    type="range"
                                                    min="10"
                                                    max="200"
                                                    value={textOverlay?.size || 40}
                                                    onChange={(e) => setTextOverlay(prev => prev ? { ...prev, size: parseInt(e.target.value) } : null)}
                                                    className="w-full account-blue-500"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-400 mb-2 block">Position (X / Y)</label>
                                            <div className="flex gap-2">
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={textOverlay?.x || 50}
                                                    onChange={(e) => setTextOverlay(prev => prev ? { ...prev, x: parseInt(e.target.value) } : null)}
                                                    className="w-full"
                                                    title="Horizontal Position"
                                                />
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={textOverlay?.y || 50}
                                                    onChange={(e) => setTextOverlay(prev => prev ? { ...prev, y: parseInt(e.target.value) } : null)}
                                                    className="w-full"
                                                    title="Vertical Position"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-xs text-gray-500 text-center py-4">
                                        Type something to enable controls
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTool === 'stickers' && (
                        <div className="flex-1 overflow-y-auto bg-black/20 p-6 space-y-6">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                                Stickers
                            </h3>

                            {/* Selected Sticker Controls */}
                            {selectedStickerId && stickers.find(s => s.id === selectedStickerId) ? (
                                <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-4 mb-4">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-sm font-semibold text-white">Selected: {stickers.find(s => s.id === selectedStickerId)?.emoji}</h4>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                setStickers(prev => prev.filter(s => s.id !== selectedStickerId));
                                                setSelectedStickerId(null);
                                            }}
                                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-6 px-2 text-xs"
                                        >
                                            Remove
                                        </Button>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span>Size</span>
                                                <span>{stickers.find(s => s.id === selectedStickerId)?.size}px</span>
                                            </div>
                                            <input
                                                type="range" min="10" max="200"
                                                value={stickers.find(s => s.id === selectedStickerId)?.size || 50}
                                                onChange={(e) => setStickers(prev => prev.map(s => s.id === selectedStickerId ? { ...s, size: Number(e.target.value) } : s))}
                                                className="w-full"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span>Pos X</span>
                                                <span>{stickers.find(s => s.id === selectedStickerId)?.x}%</span>
                                            </div>
                                            <input
                                                type="range" min="0" max="100"
                                                value={stickers.find(s => s.id === selectedStickerId)?.x || 50}
                                                onChange={(e) => setStickers(prev => prev.map(s => s.id === selectedStickerId ? { ...s, x: Number(e.target.value) } : s))}
                                                className="w-full"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span>Pos Y</span>
                                                <span>{stickers.find(s => s.id === selectedStickerId)?.y}%</span>
                                            </div>
                                            <input
                                                type="range" min="0" max="100"
                                                value={stickers.find(s => s.id === selectedStickerId)?.y || 50}
                                                onChange={(e) => setStickers(prev => prev.map(s => s.id === selectedStickerId ? { ...s, y: Number(e.target.value) } : s))}
                                                className="w-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-xs text-gray-400 text-center mb-4 bg-white/5 p-2 rounded">Select a sticker on the image to edit it.</p>
                            )}

                            <div className="grid grid-cols-5 gap-2 max-h-96 overflow-y-auto pr-1">
                                {[
                                    '🔥', '✨', '💖', '🎉', '🌟', '🦄', '🌈', '🎨', '🚀', '💀',
                                    '👽', '🤖', '🐶', '🐱', '🍕', '🍔', '👻', '🎃', '🎄', '🎁',
                                    '🎈', '🏆', '💎', '💡', '🎵', '📺', '📷', '💣', '💯', '💢',
                                    '💤', '💥', '💦', '💨', '💫', '💬', '👁️', '👄', '👍', '👎',
                                    '👋', '✌️', '💪', '🙏', '🧠', '🫀', '👑', '👠', '🎩', '🕶️',
                                    '🦋', '🌻', '🌲', '🌵', '🌴', '⚡', '❄️', '☀️', '🌙', '☁️',
                                    '🚗', '✈️', '⚓', '🏎️', '🏰', '🗽', '🗼', '🗿', '🎪', '🎢',
                                    '🎮', '🎲', '🧩', '🧸', '🧵', '🧶', '🧥', '🧦', '🧣', '🧤'
                                ].map(emoji => (
                                    <button
                                        key={emoji}
                                        className="text-2xl h-10 w-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg hover:bg-white/20 transition-all hover:scale-110"
                                        onClick={() => {
                                            const newId = Date.now();
                                            setStickers(prev => [...prev, {
                                                id: newId,
                                                emoji,
                                                x: 50 + (Math.random() * 20 - 10),
                                                y: 50 + (Math.random() * 20 - 10),
                                                size: 50
                                            }]);
                                            setSelectedStickerId(newId);
                                            toast.success(`Added ${emoji}`);
                                        }}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTool === 'frames' && (
                        <div className="flex-1 overflow-y-auto bg-black/20 p-6 space-y-6">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Frames
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-gray-300"
                                    onClick={() => setFrame({ type: 'simple', color: '#ffffff' })}
                                >
                                    <span className="block w-8 h-8 border-4 border-white mb-2"></span>
                                    Simple White
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-yellow-300"
                                    onClick={() => setFrame({ type: 'neon', color: '#fbbf24' })}
                                >
                                    <span className="block w-8 h-8 border-4 border-yellow-400 shadow-[0_0_10px_#fbbf24] mb-2"></span>
                                    Neon Gold
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-pink-300"
                                    onClick={() => setFrame({ type: 'neon', color: '#f472b6' })}
                                >
                                    <span className="block w-8 h-8 border-4 border-pink-400 shadow-[0_0_10px_#f472b6] mb-2"></span>
                                    Neon Pink
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-amber-700"
                                    onClick={() => setFrame({ type: 'vintage', color: '#3e2723' })}
                                >
                                    <span className="block w-8 h-8 border-[6px] border-amber-900 border-double mb-2"></span>
                                    Vintage
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-cyan-400"
                                    onClick={() => setFrame({ type: 'cyberpunk', color: '#00f3ff' })}
                                >
                                    <span className="block w-8 h-8 border-2 border-cyan-400 shadow-[2px_2px_0px_#ff00ff] mb-2"></span>
                                    Cyberpunk
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-gray-200"
                                    onClick={() => setFrame({ type: 'polaroid', color: '#ffffff' })}
                                >
                                    <span className="block w-8 h-8 bg-white mb-2 relative">
                                        <span className="absolute top-1 left-1 right-1 bottom-3 bg-gray-800"></span>
                                    </span>
                                    Polaroid
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-gray-400"
                                    onClick={() => setFrame({ type: 'cinema', color: '#000000' })}
                                >
                                    <div className="w-8 h-8 flex flex-col justify-between bg-gray-800 mb-2">
                                        <div className="h-1.5 bg-black w-full"></div>
                                        <div className="h-1.5 bg-black w-full"></div>
                                    </div>
                                    Cinema
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-yellow-500"
                                    onClick={() => setFrame({ type: 'gold', color: '#ffd700' })}
                                >
                                    <span className="block w-8 h-8 border-4 border-yellow-600 bg-gradient-to-br from-yellow-300 to-yellow-700 mb-2 box-border"></span>
                                    Gold Lux
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-gray-200"
                                    onClick={() => setFrame({ type: 'silver', color: '#e5e7eb' })}
                                >
                                    <div className="w-8 h-8 relative mb-2">
                                        <div className="absolute inset-0 border-l-4 border-t-4 border-gray-200 border-r-4 border-b-4 border-gray-500"></div>
                                        <div className="absolute inset-0 border-r-4 border-b-4 border-gray-600 opacity-50"></div>
                                    </div>
                                    Silver 3D
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 flex flex-col gap-1 bg-white/5 border-white/10 hover:bg-white/10 text-orange-200"
                                    onClick={() => setFrame({ type: 'wood', color: '#5d4037' })}
                                >
                                    <div className="w-8 h-8 relative mb-2">
                                        <div className="absolute inset-0 border-l-4 border-t-4 border-[#8d6e63] border-r-4 border-b-4 border-[#4e342e]"></div>
                                    </div>
                                    Wood 3D
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="col-span-2 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                    onClick={() => setFrame(null)}
                                >
                                    Remove Frame
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageGeneratorPage;
