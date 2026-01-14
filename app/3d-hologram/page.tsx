"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import {
    Download,
    Copy,
    Layers,
    Sparkles,
    Move3d,
    ArrowLeft,
    Share2,
    Zap, // Icon for Shatter
    RotateCcw,
    Palette,
    Droplets,
    Type, // Icon for Text
    Code, // Icon for Code
    CircleDashed, // Icon for Portal
    Monitor, // Icon for Retro
    Grid3X3, // Icon for Pixel
    Tv, // Icon for CRT
    Smartphone, // Icon for Phone
    Laptop, // Icon for Laptop
    Layout, // Icon for Browser
    LayoutTemplate, // Icon for Hero
    BookTemplate, // Icon for Hero
    MousePointerClick, // Icon for Hero
    FileJson, // Icon for Config
    Check,
    Tornado, // Icon for Vortex
    Activity, // Icon for Glitch
    Keyboard, // Icon for Typing
    Magnet, // Icon for Magnet
    Sigma, // Icon for Noise/grain
    Timer, // Icon for Timer
    Grid, // Icon for Dither
    Network, // Icon for Constellation
    Binary, // Icon for ASCII
    Frame, // Icon for Border Beam
    Wallpaper, // Icon for Mesh
    ArrowDown, // Icon for Gravity
    BoxSelect, // Icon for Cyber
    CircleDot, // Icon for Halftone
    FlipVertical, // Icon for Reflection
    Award, // Icon for Badge
    Users, // Icon for Social Proof
    Play, // Icon for Secondary CTA
    Highlighter, // Icon for Gradient Text
    Upload, // Icon for Upload
    Sliders, // Icon for Filters
    Image as ImageIcon // Icon for Image
} from "lucide-react";
import Link from 'next/link';
import { toast } from 'sonner';

// Particle Interface
interface Particle {
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    color: string;
    size: number;
    rotation: number;
    rotSpeed: number;
}

export default function HologramCreatorPage() {
    // State
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [isShattered, setIsShattered] = useState(false); // Shatter Mode Toggle
    const [activeTab, setActiveTab] = useState<'PHYSICS' | 'ASSETS' | 'RETRO' | 'MOCKUP' | 'HERO' | 'FILTERS'>('PHYSICS');
    const [palette, setPalette] = useState<string[]>([]);

    // Card Settings
    const [settings, setSettings] = useState({
        intensity: 20,
        glowColor: "#00ffcc",
        shineOpacity: 0.6,
        depth: 50,
        vortex: false,
        magnet: false,
        constellation: false, // NEW: Constellation Mode
        gravity: false // NEW: Gravity Mode
    });

    // Glassmorphism Settings
    const [glass, setGlass] = useState({
        enabled: false,
        blur: 10,
        opacity: 20,
        saturation: 100,
        rgbSplit: false,
        noise: false,
        mesh: false, // NEW: Mesh Gradient
        cyber: false, // NEW: Cyber Border
        title: "Glass Card",
        description: "Frosted glass effect generated live."
    });

    // Portal Settings
    const [portal, setPortal] = useState({
        enabled: false,
        color: "#a855f7", // Purple
        speed: 3, // Seconds per rotation
        glow: 20
    });

    // Retro Settings
    const [retro, setRetro] = useState({
        size: 10, // Pixel size (higher = blockier)
        crt: false,
        glitch: false,
        dither: false,
        ascii: false, // NEW: ASCII Mode
        halftone: false // NEW: Halftone
    });

    // Mockup Settings
    const [mockup, setMockup] = useState({
        type: 'PHONE' as 'PHONE' | 'LAPTOP' | 'BROWSER',
        bg: 'gradient',
        tilt: true,
        dynamicBg: false,
        reflection: false // NEW: Reflection
    });

    // Hero Settings
    const [hero, setHero] = useState({
        layout: 'SPLIT' as 'SPLIT' | 'CENTER' | 'DIAGONAL', // Added DIAGONAL
        headline: 'Experience the Future of Web',
        subtext: 'Build faster, scale smarter, and create stunning digital experiences with our advanced platform.',
        cta: 'Get Started Now',
        typing: false,
        timer: false,
        borderBeam: false,
        badge: false,
        socialProof: false,
        gradientText: false,
        secondaryCta: false
    });

    // Image Filter Settings
    const [filters, setFilters] = useState({
        brightness: 100,
        contrast: 100,
        saturation: 100,
        grayscale: 0,
        sepia: 0,
        blur: 0
    });

    // File Upload Ref
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Typing Effect State
    const [displayedHeadline, setDisplayedHeadline] = useState(hero.headline);

    // Mouse Tracking
    const cardRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [shine, setShine] = useState({ x: 50, y: 50, opacity: 0 });

    // Canvas Refs for Shatter & Analysis & Retro
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const retroCanvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const saved = localStorage.getItem("AI_IMAGE_GEN_STATE");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.generatedImage) {
                    setImage(parsed.generatedImage);
                    extractPalette(parsed.generatedImage);
                } else if (parsed.originalImage) {
                    setImage(parsed.originalImage);
                    extractPalette(parsed.originalImage);
                }
            } catch (e) {
                console.error("Failed to load image", e);
            }
        }
        setLoading(false);
    }, []);

    // Helper: Extract Colors using Canvas
    const extractPalette = (imgSrc: string) => {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.src = imgSrc;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            canvas.width = 100; // Small size for faster processing
            canvas.height = 100;
            ctx.drawImage(img, 0, 0, 100, 100);

            const data = ctx.getImageData(0, 0, 100, 100).data;
            const colors: string[] = [];
            // Simple sampling every 100th pixel to get distribution
            for (let i = 0; i < data.length; i += 400) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                // Convert to Hex
                const hex = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
                colors.push(hex);
            }

            const unique = Array.from(new Set(colors)).slice(0, 10); // Expanded to 10 colors
            setPalette(unique);
        }
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                setImage(result);
                extractPalette(result);
                toast.success("Image uploaded successfully!");
            };
            reader.readAsDataURL(file);
        }
    };

    const PRESET_COLORS = [
        "#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4",
        "#3b82f6", "#6366f1", "#8b5cf6", "#d946ef", "#f43f5e", "#ffffff"
    ];

    // Hero Typing Effect Logic
    useEffect(() => {
        if (!hero.typing) {
            setDisplayedHeadline(hero.headline);
            return;
        }

        let i = 0;
        setDisplayedHeadline("");
        const interval = setInterval(() => {
            setDisplayedHeadline(hero.headline.slice(0, i + 1));
            i++;
            if (i >= hero.headline.length) clearInterval(interval);
        }, 50);

        return () => clearInterval(interval);
    }, [hero.typing, hero.headline]);


    // Physics Engine for Shatter, Vortex, Magnet, Constellation
    useEffect(() => {
        if (!isShattered || !canvasRef.current || !containerRef.current || !image) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = containerRef.current.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        const particleCount = settings.constellation ? 300 : 1000; // Fewer particles for constellation perf
        const particles: Particle[] = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: canvas.width / 2 + (Math.random() - 0.5) * 300,
                y: canvas.height / 2 + (Math.random() - 0.5) * 400,
                z: (Math.random() - 0.5) * 500,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                vz: (Math.random() - 0.5) * 4,
                color: Math.random() > 0.5 ? settings.glowColor : '#ffffff',
                size: Math.random() * 4 + 1,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 10
            });
        }
        particlesRef.current = particles;

        const animate = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Physics Loop
            particlesRef.current.forEach((p, index) => {
                const dx = p.x - mouseRef.current.x;
                const dy = p.y - mouseRef.current.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (settings.vortex) {
                    const angle = Math.atan2(dy, dx);
                    p.vx -= Math.cos(angle) * 0.5; // Pull in
                    p.vy -= Math.sin(angle) * 0.5;
                    p.vx += Math.cos(angle + Math.PI / 2) * 2; // Spin
                    p.vy += Math.sin(angle + Math.PI / 2) * 2;
                    p.vx *= 0.95; // Drag
                    p.vy *= 0.95;
                } else if (settings.magnet) {
                    if (dist < 300) {
                        const force = (300 - dist) / 1000;
                        p.vx -= (dx / dist) * force * 5;
                        p.vy -= (dy / dist) * force * 5;
                    }
                } else if (settings.gravity) {
                    p.vy += 0.5; // Gravity
                    if (p.y + p.size > canvas.height) {
                        p.y = canvas.height - p.size;
                        p.vy *= -0.6; // Bounce with dampening
                    }
                } else {
                    if (dist < 200) {
                        const force = (200 - dist) / 200;
                        p.vx += (dx / dist) * force * 0.5;
                        p.vy += (dy / dist) * force * 0.5;
                    }
                }

                p.x += p.vx;
                p.y += p.vy;

                if (settings.magnet) {
                    p.vx *= 0.96;
                    p.vy *= 0.96;
                } else if (!settings.vortex && !settings.gravity) {
                    p.vx *= 0.99;
                    p.vy *= 0.99;
                }

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                // Draw Particle
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.8;
                ctx.beginPath();
                ctx.rect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.fill();
                ctx.restore();

                // Constellation Logic
                if (settings.constellation) {
                    for (let j = index + 1; j < particlesRef.current.length; j++) {
                        const p2 = particlesRef.current[j];
                        const dx2 = p.x - p2.x;
                        const dy2 = p.y - p2.y;
                        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

                        if (dist2 < 100) {
                            ctx.beginPath();
                            ctx.strokeStyle = p.color;
                            ctx.globalAlpha = 1 - (dist2 / 100);
                            ctx.lineWidth = 0.5;
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.stroke();
                        }
                    }
                }

                p.rotation += p.rotSpeed;
            });

            requestRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isShattered, settings.glowColor, settings.vortex, settings.magnet, settings.constellation, settings.gravity]);

    // Retro Pixel Effect logic (Updated with Glitch, Dither, ASCII)
    useEffect(() => {
        if (activeTab !== 'RETRO' || !retroCanvasRef.current || !image) return;
        const canvas = retroCanvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Use higher res for ASCII readability, lower for pixel
        canvas.width = retro.ascii ? 800 : 500;
        canvas.height = retro.ascii ? 800 : 500;

        ctx.imageSmoothingEnabled = false;
        const img = new Image();
        img.src = image;
        img.crossOrigin = "Anonymous";
        img.onload = () => {
            const drawFrame = () => {
                const w = canvas.width;
                const h = canvas.height;

                // HALFTONE EFFECT
                if (retro.halftone) {
                    const gridSize = 8;
                    ctx.fillStyle = "#fff";
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = "#000";

                    const off = document.createElement('canvas');
                    off.width = w; off.height = h;
                    const offCtx = off.getContext('2d');
                    if (!offCtx) return;
                    offCtx.drawImage(img, 0, 0, w, h);
                    const data = offCtx.getImageData(0, 0, w, h).data;

                    for (let y = 0; y < h; y += gridSize) {
                        for (let x = 0; x < w; x += gridSize) {
                            const i = (y * w + x) * 4;
                            const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
                            const radius = (1 - avg / 255) * (gridSize / 2);
                            ctx.beginPath();
                            ctx.arc(x, y, radius, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    return;
                }

                // ASCII EFFECT
                if (retro.ascii) {
                    ctx.fillStyle = "#000000";
                    ctx.fillRect(0, 0, w, h);

                    const off = document.createElement('canvas');
                    const scale = 0.15; // Scale down
                    off.width = w * scale;
                    off.height = h * scale;
                    const offCtx = off.getContext('2d');
                    if (!offCtx) return;
                    offCtx.drawImage(img, 0, 0, off.width, off.height);
                    const data = offCtx.getImageData(0, 0, off.width, off.height).data;

                    ctx.font = '10px monospace';
                    ctx.fillStyle = "#00ff00"; // Green Matrix style

                    const chars = " .:-=+*#%@";

                    for (let y = 0; y < off.height; y++) {
                        for (let x = 0; x < off.width; x++) {
                            const idx = (y * off.width + x) * 4;
                            const avg = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
                            if (avg > 20) {
                                const charIdx = Math.floor((avg / 255) * (chars.length - 1));
                                ctx.fillText(chars[charIdx], x * (1 / scale) * 0.6, y * (1 / scale) * 0.6);
                            }
                        }
                    }
                    return; // Skip other effects if ASCII
                }

                const pixelW = w / retro.size;
                const pixelH = h / retro.size;

                // Temp canvas for pixelation
                const off = document.createElement('canvas');
                off.width = pixelW;
                off.height = pixelH;
                const offCtx = off.getContext('2d');
                if (!offCtx) return;

                offCtx.imageSmoothingEnabled = false;
                offCtx.drawImage(img, 0, 0, pixelW, pixelH);

                // Dither Effect Process
                let finalData = offCtx.getImageData(0, 0, pixelW, pixelH);
                if (retro.dither) {
                    const d = finalData.data;
                    for (let i = 0; i < d.length; i += 4) {
                        const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
                        const v = avg < 128 ? 0 : 255;
                        d[i] = v; d[i + 1] = v; d[i + 2] = v;
                    }
                    offCtx.putImageData(finalData, 0, 0);
                }

                ctx.drawImage(off, 0, 0, w, h);

                // Glitch Effect
                if (retro.glitch) {
                    if (Math.random() > 0.8) {
                        const slices = Math.floor(Math.random() * 5) + 1;
                        for (let i = 0; i < slices; i++) {
                            const sliceH = Math.random() * 50;
                            const sliceY = Math.random() * h;
                            const sliceXOffset = (Math.random() - 0.5) * 40;
                            ctx.drawImage(canvas, 0, sliceY, w, sliceH, sliceXOffset, sliceY, w, sliceH);

                            ctx.globalCompositeOperation = "color-dodge";
                            ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,0,0,0.1)" : "rgba(0,0,255,0.1)";
                            ctx.fillRect(0, sliceY, w, sliceH);
                            ctx.globalCompositeOperation = "source-over";
                        }
                    }
                }

                if (retro.crt) {
                    ctx.fillStyle = "rgba(18, 16, 16, 0.1)";
                    for (let i = 0; i < h; i += 4) ctx.fillRect(0, i, w, 2);
                    const grad = ctx.createRadialGradient(w / 2, h / 2, h / 3, w / 2, h / 2, h);
                    grad.addColorStop(0, "rgba(0,0,0,0)");
                    grad.addColorStop(1, "rgba(0,0,0,0.4)");
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, w, h);
                }

                if (retro.glitch) {
                    requestAnimationFrame(drawFrame);
                }
            }
            drawFrame();
        };
    }, [activeTab, retro, image]);


    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        }

        // Allow tilt for Physics, Assets, and Mockup
        if (activeTab === 'HERO' && !isShattered) return;

        if (!cardRef.current && (activeTab !== 'MOCKUP')) return;

        // Use container for mockups if cardRef is null
        const target = cardRef.current || containerRef.current;
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const yPct = mouseX / width;
        const xPct = mouseY / height;

        const rY = (yPct - 0.5) * settings.intensity * 2;
        const rX = (xPct - 0.5) * -settings.intensity * 2;

        setRotate({ x: rX, y: rY });
        setShine({ x: yPct * 100, y: xPct * 100, opacity: 1 });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
        setShine(s => ({ ...s, opacity: 0 }));
    };

    const copyGlassCode = () => { navigator.clipboard.writeText("/* Glass Code */"); toast.success("Glass Component Copied!"); };
    const copyPortalCode = () => { navigator.clipboard.writeText("/* Portal Code */"); toast.success("Portal Code Copied!"); }
    const copyHologramCSS = () => { navigator.clipboard.writeText("/* Hologram CSS Code */"); toast.success("Hologram CSS Copied!"); }
    const copyColor = (color: string) => { navigator.clipboard.writeText(color); toast.success(`Copied ${color}`); }
    const downloadRetro = () => { if (retroCanvasRef.current) { const link = document.createElement('a'); link.download = 'retro.png'; link.href = retroCanvasRef.current.toDataURL(); link.click(); } }

    // Copy Hero Code
    const copyHeroCode = () => {
        const splitCode = `
// Modern Split Hero Section using Tailwind CSS
export default function Hero() {
  return (
    <section className="bg-white dark:bg-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight ${hero.gradientText ? 'bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600' : 'text-gray-900 dark:text-white'}">
            ${hero.typing ? '{/* Typing Effect */}' : ''}
            ${hero.headline}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            ${hero.subtext}
          </p>
          ${hero.timer ? `
          <div className="flex gap-4 text-center">
             <div className="p-3 bg-gray-100 rounded-lg"><div className="text-2xl font-bold">02</div><div className="text-xs">Days</div></div>
             <div className="p-3 bg-gray-100 rounded-lg"><div className="text-2xl font-bold">14</div><div className="text-xs">Hours</div></div>
             <div className="p-3 bg-gray-100 rounded-lg"><div className="text-2xl font-bold">36</div><div className="text-xs">Mins</div></div>
          </div>
          ` : ''}
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-blue-500/30">
                ${hero.cta}
            </button>
            ${hero.secondaryCta ? `<button className="px-8 py-4 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center gap-2">Demo</button>` : ''}
          </div>
          ${hero.socialProof ? `
          <div className="flex items-center gap-4 pt-4">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>)}
             </div>
             <p className="text-sm text-gray-500">Trusted by 2,000+ teams</p>
          </div>` : ''}
        </div>
        <div className="relative">
          ${hero.borderBeam ? '<div className="absolute inset-[-10px] rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-75 blur-lg animate-pulse"></div>' : ''}
          <img src="${image || 'https://via.placeholder.com/600'}" alt="Hero" className="rounded-2xl shadow-2xl relative z-10 w-full object-cover" />
          <div className="absolute top-10 -right-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl -z-0"></div>
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl -z-0"></div>
        </div>
      </div>
    </section>
  );
}
`;
        const centerCode = `
// Immersive Center Hero Section using Tailwind CSS
export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0">
         <img src="${image || 'https://via.placeholder.com/600'}" alt="Background" className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            ${hero.typing ? '{/* Typing Effect */}' : ''}
            ${hero.headline}
        </h1>
        <p className="text-xl text-gray-200 opacity-90">
            ${hero.subtext}
        </p>
         ${hero.timer ? `
          <div className="flex justify-center gap-4 text-white">
             <div className="p-3 bg-white/20 backdrop-blur rounded-lg"><div className="text-2xl font-bold">02</div><div className="text-xs">Days</div></div>
             <div className="p-3 bg-white/20 backdrop-blur rounded-lg"><div className="text-2xl font-bold">14</div><div className="text-xs">Hours</div></div>
             <div className="p-3 bg-white/20 backdrop-blur rounded-lg"><div className="text-2xl font-bold">36</div><div className="text-xs">Mins</div></div>
          </div>
          ` : ''}
        <button className="px-8 py-4 bg-white text-black font-bold rounded-lg transition-transform hover:scale-105">
            ${hero.cta}
        </button>
      </div>
    </section>
  );
}
`;
        const diagonalCode = `
// Diagonal Split Hero Section
export default function Hero() {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-gray-900">
      <div className="absolute top-0 left-0 w-full h-full bg-white z-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }}></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 px-6 py-20">
        <div className="space-y-6">
           <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
             ${hero.headline}
           </h1>
           <p className="text-xl text-gray-600">
             ${hero.subtext}
           </p>
           <button className="px-8 py-4 bg-black text-white font-bold rounded-lg shadow-xl hover:scale-105 transition-transform">
             ${hero.cta}
           </button>
        </div>
        <div className="relative h-[400px]">
           <img src="${image || 'https://via.placeholder.com/600'}" className="w-full h-full object-cover rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
        </div>
      </div>
    </section>
  );
}
`;
        let codeToCopy = splitCode;
        if (hero.layout === 'CENTER') codeToCopy = centerCode;
        if (hero.layout === 'DIAGONAL') codeToCopy = diagonalCode;

        navigator.clipboard.writeText(codeToCopy);
        toast.success("Hero Section Code Copied!");
    }

    const downloadFilteredImage = () => {
        if (!image) return;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.src = image;
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            if (ctx) {
                // Apply filters
                ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)`;
                ctx.drawImage(img, 0, 0);
                const link = document.createElement('a');
                link.download = 'filtered-image.png';
                link.href = canvas.toDataURL('image/png');
                link.click();
                toast.success("Image Downloaded!");
            }
        };
    };

    // Physics Config Copy
    const copyPhysicsConfig = () => {
        const config = JSON.stringify(settings, null, 2);
        navigator.clipboard.writeText(config);
        toast.success("Physics Config Copied!");
    };

    if (loading) return <div className="text-white p-10">Loading...</div>;
    if (!image) return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
            <Layers className="w-16 h-16 text-gray-500 mb-4" />
            <h1 className="text-2xl font-bold mb-2">No Image Found</h1>
            <p className="text-gray-400 mb-6">Please generate an image in the Generator first.</p>
            <Link href="/image-generator"><button className="px-6 py-3 bg-blue-600 rounded-lg">Go to Generator</button></Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-purple-500/30">
            {/* Header */}
            <header className="border-b border-white/10 p-4 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-md z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="p-2 hover:bg-white/5 rounded-lg transition">
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                        </Link>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
                            <Move3d className="w-6 h-6 text-blue-400" /> Web Asset Studio
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                        <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-xs font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                            <Upload className="w-4 h-4" /> Upload Image
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">

                {/* PREVIEW AREA */}
                <div
                    ref={containerRef}
                    className="lg:col-span-2 flex items-center justify-center min-h-[500px] bg-white/5 rounded-3xl border border-white/10 relative overflow-hidden group"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        perspective: `1000px`, // Default perspective
                        backgroundColor: mockup.dynamicBg && activeTab === 'MOCKUP' && palette.length > 0 ? palette[0] : 'rgba(255,255,255,0.05)',
                        // Mesh Gradient bg
                        backgroundImage: glass.mesh && activeTab === 'ASSETS' && palette.length > 1
                            ? `radial-gradient(at 0% 0%, ${palette[0]} 0px, transparent 50%), radial-gradient(at 100% 0%, ${palette[1]} 0px, transparent 50%), radial-gradient(at 100% 100%, ${palette[2]} 0px, transparent 50%), radial-gradient(at 0% 100%, ${palette[3] || palette[0]} 0px, transparent 50%)`
                            : 'none'
                    }}
                >
                    {!image && (
                        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a]/90 backdrop-blur-sm p-10 text-center cursor-pointer transition-all hover:bg-[#0a0a0a]/80" onClick={() => fileInputRef.current?.click()}>
                            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 animate-bounce border border-white/10 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-colors">
                                <Upload className="w-10 h-10 text-gray-400 group-hover:text-blue-400" />
                            </div>
                            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">Upload Your Photo</h2>
                            <p className="text-gray-500 text-sm max-w-xs mx-auto mb-6">Drag & drop or click to upload an image to start generating assets.</p>
                            <div className="flex gap-2 justify-center">
                                <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-gray-400">JPG</span>
                                <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-gray-400">PNG</span>
                                <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-gray-400">WEBP</span>
                            </div>
                        </div>
                    )}

                    {!mockup.dynamicBg && !glass.mesh && <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>}

                    {/* SHATTER LAYER */}
                    {isShattered && (
                        <canvas ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none animate-in fade-in duration-300" />
                    )}

                    {/* HERO LAYER */}
                    {activeTab === 'HERO' && !isShattered && (
                        <div className="z-10 w-full h-full absolute inset-0 bg-white dark:bg-gray-900 border-none overflow-y-auto">
                            {/* PREVIEW CONTAINER */}
                            {hero.layout === 'SPLIT' && (
                                <div className="h-full flex items-center p-8 bg-white text-black">
                                    <div className="grid grid-cols-2 gap-8 items-center w-full max-w-3xl mx-auto">
                                        <div className="space-y-4">
                                            {hero.badge && (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                                                    <Award className="w-3 h-3" /> New Release 2.0
                                                </span>
                                            )}
                                            <h1 className={`text-2xl font-extrabold leading-tight ${hero.gradientText ? 'bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600' : ''}`}>
                                                {displayedHeadline}
                                                {hero.typing && <span className="animate-pulse">|</span>}
                                            </h1>
                                            <p className="text-xs text-gray-600">{hero.subtext}</p>

                                            {/* Timer */}
                                            {hero.timer && (
                                                <div className="flex gap-2">
                                                    <div className="px-3 py-2 bg-gray-100 rounded text-center"><div className="text-lg font-bold leading-none">02</div><div className="text-[10px] text-gray-500">Days</div></div>
                                                    <div className="px-3 py-2 bg-gray-100 rounded text-center"><div className="text-lg font-bold leading-none">14</div><div className="text-[10px] text-gray-500">Hours</div></div>
                                                    <div className="px-3 py-2 bg-gray-100 rounded text-center"><div className="text-lg font-bold leading-none">36</div><div className="text-[10px] text-gray-500">Mins</div></div>
                                                </div>
                                            )}

                                            <div className="flex gap-2">
                                                <button className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg text-xs">{hero.cta}</button>
                                                {hero.secondaryCta && (
                                                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold rounded-lg text-xs flex items-center gap-1">
                                                        <Play className="w-3 h-3" /> Demo
                                                    </button>
                                                )}
                                            </div>

                                            {hero.socialProof && (
                                                <div className="flex items-center gap-2 pt-2">
                                                    <div className="flex -space-x-2">
                                                        {[1, 2, 3, 4].map(i => <div key={i} className="w-6 h-6 rounded-full border border-white bg-gray-200" style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`, backgroundSize: 'cover' }}></div>)}
                                                    </div>
                                                    <div className="text-[10px] text-gray-500 font-medium">Trusted by <span className="text-gray-900 font-bold">2,000+</span> teams</div>
                                                </div>
                                            )}
                                        </div>
                                        {/* Hero Image with Border Beam */}
                                        <div className="relative">
                                            {hero.borderBeam && <div className="absolute inset-[-6px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-75 blur-md animate-pulse"></div>}
                                            <div className="rounded-xl overflow-hidden shadow-2xl relative z-10">
                                                <img src={image} className="w-full h-full object-cover" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {hero.layout === 'CENTER' && (
                                <div className="h-full flex items-center justify-center relative bg-black">
                                    <div className="absolute inset-0 opacity-50">
                                        <img src={image} className="w-full h-full object-cover" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                    </div>
                                    <div className="relative z-10 text-center max-w-xl mx-auto px-4 text-white">
                                        {hero.badge && (
                                            <div className="flex justify-center mb-4">
                                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/30">
                                                    <Award className="w-3 h-3" /> New Release 2.0
                                                </span>
                                            </div>
                                        )}
                                        <h1 className={`text-3xl font-extrabold mb-4 ${hero.gradientText ? 'bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400' : ''}`}>
                                            {displayedHeadline}
                                            {hero.typing && <span className="animate-pulse">|</span>}
                                        </h1>
                                        <p className="text-sm opacity-90 mb-6">{hero.subtext}</p>

                                        {/* Timer */}
                                        {hero.timer && (
                                            <div className="flex justify-center gap-2 mb-6 text-black">
                                                <div className="px-3 py-2 bg-white rounded text-center"><div className="text-lg font-bold leading-none">02</div><div className="text-[10px] text-gray-500">Days</div></div>
                                                <div className="px-3 py-2 bg-white rounded text-center"><div className="text-lg font-bold leading-none">14</div><div className="text-[10px] text-gray-500">Hours</div></div>
                                                <div className="px-3 py-2 bg-white rounded text-center"><div className="text-lg font-bold leading-none">36</div><div className="text-[10px] text-gray-500">Mins</div></div>
                                            </div>
                                        )}

                                        <div className="flex justify-center gap-4">
                                            <button className="px-6 py-2 bg-white text-black font-bold rounded-full text-sm">{hero.cta}</button>
                                            {hero.secondaryCta && (
                                                <button className="px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full text-sm flex items-center gap-2">
                                                    <Play className="w-3 h-3" /> Demo
                                                </button>
                                            )}
                                        </div>

                                        {hero.socialProof && (
                                            <div className="flex flex-col items-center gap-2 pt-4">
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-8 h-8 rounded-full border border-black bg-gray-200" style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`, backgroundSize: 'cover' }}></div>)}
                                                </div>
                                                <div className="text-xs text-gray-300">Join <span className="text-white font-bold">10,000+</span> happy users</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {hero.layout === 'DIAGONAL' && (
                                <div className="h-full flex items-center relative bg-gray-900 overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-full bg-white z-0" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }}></div>
                                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 px-12 w-full">
                                        <div className="space-y-8">
                                            {hero.badge && (
                                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black text-white text-[10px] font-bold uppercase tracking-wider">
                                                    <Award className="w-3 h-3" /> New
                                                </span>
                                            )}
                                            <h1 className={`text-6xl font-black tracking-tighter leading-none text-black`}>
                                                {displayedHeadline}
                                            </h1>
                                            <p className="text-xl text-gray-600 font-medium">{hero.subtext}</p>
                                            <div className="flex gap-4">
                                                <button className="px-8 py-4 bg-black text-white font-bold rounded-xl shadow-2xl hover:-translate-y-1 transition-transform">{hero.cta}</button>
                                            </div>
                                        </div>
                                        <div className="relative h-[400px] w-full flex items-center justify-center">
                                            <div className="relative w-full h-full">
                                                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                                                <img src={image} className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white/10" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* MOCKUP LAYER (Updated with Tilt) */}
                    {activeTab === 'MOCKUP' && !isShattered && (

                        <div className="z-10 animate-in zoom-in-50 duration-500 scale-75 lg:scale-100 flex flex-col items-center justify-center preserve-3d transition-transform duration-100 ease-out"
                            style={{
                                transform: mockup.tilt ? `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` : 'none'
                            }}
                        >
                            {/* REFLECTION */}
                            {mockup.reflection && (
                                <div className="absolute top-full left-0 right-0 h-24 scale-y-[-1] opacity-30 mt-2 pointer-events-none origin-top blur-sm"
                                    style={{ backgroundImage: `linear-gradient(to bottom, transparent, transparent), url(${image})`, backgroundSize: 'cover', maskImage: 'linear-gradient(to top, transparent, black)' }}>
                                </div>
                            )}
                            {/* PHONE FRAME */}
                            {mockup.type === 'PHONE' && (
                                <div className="w-[280px] h-[580px] bg-black rounded-[40px] border-[8px] border-gray-800 relative shadow-2xl overflow-hidden ring-4 ring-black/50">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl z-20"></div> {/* Notch */}
                                    <img src={image} className="w-full h-full object-cover" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                </div>
                            )}

                            {/* LAPTOP FRAME */}
                            {mockup.type === 'LAPTOP' && (
                                <div className="relative">
                                    <div className="w-[500px] h-[320px] bg-black rounded-t-xl border-[8px] border-gray-800 relative shadow-2xl overflow-hidden ring-1 ring-white/10">
                                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-600 rounded-full z-20"></div> {/* Cam */}
                                        <img src={image} className="w-full h-full object-cover" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                    </div>
                                    <div className="w-[600px] h-[20px] bg-gray-800 rounded-b-xl mx-auto -mt-[1px] shadow-xl relative">
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-2 bg-gray-700 rounded-b-lg"></div>
                                    </div>
                                </div>
                            )}

                            {/* BROWSER FRAME */}
                            {mockup.type === 'BROWSER' && (
                                <div className="w-[550px] bg-[#1a1a1a] rounded-lg shadow-2xl overflow-hidden border border-white/10">
                                    <div className="h-8 bg-[#2a2a2a] flex items-center px-4 gap-2 border-b border-white/5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                        <div className="flex-1 text-center text-[10px] text-gray-500 font-mono">my-awesome-site.com</div>
                                    </div>
                                    <div className="aspect-video relative">
                                        <img src={image} className="w-full h-full object-cover" style={{ filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* RETRO LAYER (With Glitch) */}
                    {activeTab === 'RETRO' && !isShattered && (
                        <div className="z-10 relative shadow-2xl">
                            <div className={`relative ${retro.crt ? 'contrast-125 brightness-110 saturate-120' : ''}`} style={{ boxShadow: retro.crt ? '0 0 20px rgba(0,255,0,0.2)' : 'none', borderRadius: '16px', overflow: 'hidden' }}>
                                <canvas ref={retroCanvasRef} className="block max-w-[350px] sm:max-w-[450px]" style={{ imageRendering: 'pixelated' }} />
                            </div>
                        </div>
                    )}

                    {/* STANDARD 3D HOLOGRAM LAYER (Physics, Assets, Filters) */}
                    <AnimatePresence>
                        {!isShattered && (activeTab === 'PHYSICS' || activeTab === 'ASSETS' || activeTab === 'FILTERS') && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 1.5, opacity: 0, filter: "blur(10px)" }}
                                className="relative cursor-pointer z-10 flex items-center justify-center"
                                style={{
                                    perspective: `${1000 + (100 - settings.depth) * 20}px`,
                                    width: portal.enabled ? '350px' : '350px',
                                    height: portal.enabled ? '350px' : '350px',
                                }}
                                onClick={() => setIsShattered(true)}
                            >
                                {/* PORTAL RING */}
                                {portal.enabled && (
                                    <motion.div
                                        className="absolute inset-[-40px] rounded-full z-0 pointer-events-none"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: portal.speed, repeat: Infinity, ease: "linear" }}
                                        style={{
                                            background: `conic-gradient(from 0deg, transparent, ${portal.color}, transparent 60%)`,
                                            filter: `blur(${portal.glow}px)`,
                                            opacity: 0.6
                                        }}
                                    />
                                )}

                                <motion.div ref={cardRef} className={`w-full h-full shadow-2xl relative preserve-3d transition-all duration-500 ${portal.enabled ? 'rounded-full scale-90' : 'rounded-2xl'}`} style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}>
                                    <img src={image} className={`w-full h-full object-cover border border-white/10 transition-all duration-500 ${portal.enabled ? 'rounded-full' : 'rounded-2xl'}`} style={{ boxShadow: `0 20px 50px -10px ${settings.glowColor}40`, filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px)` }} />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-50 pointer-events-none mix-blend-overlay rounded-2xl"></div>

                                    {/* Glass Effect */}
                                    {glass.enabled && !portal.enabled && (
                                        <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl border border-white/30 transition-all duration-300 backdrop-blur-md"
                                            style={{
                                                background: `rgba(255, 255, 255, ${glass.opacity / 100})`,
                                                backdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
                                                WebkitBackdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%)`,
                                                transform: "translateZ(40px)",
                                                // RGB Split Effect
                                                textShadow: glass.rgbSplit ? '-2px 0 red, 2px 0 blue' : 'none',
                                                boxShadow: glass.rgbSplit ? '-4px 0 0 rgba(255,0,0,0.3), 4px 0 0 rgba(0,0,255,0.3)' : '0 4px 30px rgba(0, 0, 0, 0.1)',
                                                borderStyle: glass.cyber ? 'dashed' : 'solid',
                                                borderWidth: glass.cyber ? '2px' : '1px'
                                            }}
                                        >
                                            {/* Noise Texture */}
                                            {glass.noise && (
                                                <div className="absolute inset-0 opacity-20 pointer-events-none rounded-xl" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                                            )}

                                            <h3 className="text-black font-bold text-lg mb-1 relative z-10">{glass.title}</h3>
                                            <p className="text-black/70 text-xs relative z-10">{glass.description}</p>
                                        </div>
                                    )}

                                    {!glass.enabled && !portal.enabled && (
                                        <div className="absolute bottom-6 left-6 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/20 text-xs font-mono font-bold text-white tracking-widest pointer-events-none" style={{ transform: "translateZ(30px)" }}>HOLOGRAM</div>
                                    )}
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Hint Text */}
                    {activeTab === 'PHYSICS' && (
                        <div className="absolute bottom-4 text-xs text-gray-500 font-mono flex items-center gap-2">
                            <span>Hover to Rotate • Click to <span className="text-red-400 font-bold">SHATTER</span></span>
                        </div>
                    )}
                </div>

                {/* CONTROLS */}
                <div className="space-y-6 animate-in slide-in-from-right duration-500">

                    {/* Mode Switcher */}
                    <div className="bg-[#111] p-1 rounded-xl flex flex-wrap gap-1 border border-white/10">
                        <button onClick={() => setActiveTab('PHYSICS')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'PHYSICS' ? 'bg-white/10 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                            <Sparkles className="w-3 h-3" /> Physics
                        </button>
                        <button onClick={() => setActiveTab('ASSETS')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'ASSETS' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                            <Palette className="w-3 h-3" /> Assets
                        </button>
                        <button onClick={() => setActiveTab('RETRO')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'RETRO' ? 'bg-green-600 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                            <Monitor className="w-3 h-3" /> Retro
                        </button>
                        <button onClick={() => setActiveTab('MOCKUP')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'MOCKUP' ? 'bg-orange-500 text-black' : 'text-gray-500 hover:bg-white/5'}`}>
                            <Layout className="w-3 h-3" /> Mockup
                        </button>
                        <button onClick={() => setActiveTab('HERO')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'HERO' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                            <LayoutTemplate className="w-3 h-3" /> Hero
                        </button>
                        <button onClick={() => setActiveTab('FILTERS')} className={`flex-1 min-w-[60px] py-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${activeTab === 'FILTERS' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-white/5'}`}>
                            <Sliders className="w-3 h-3" /> Filters
                        </button>
                    </div>

                    {/* PHYSICS TAB */}
                    {activeTab === 'PHYSICS' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6">
                            <h2 className="font-bold text-blue-400">3D Actions</h2>
                            <button onClick={() => setIsShattered(!isShattered)} className="w-full py-4 rounded-xl font-bold bg-white/5 border border-white/10 flex items-center justify-center gap-2 hover:bg-white/10">
                                {isShattered ? "Reset" : <><Zap className="w-4 h-4 text-red-400" /> Shatter</>}
                            </button>

                            <div className="grid grid-cols-3 gap-2">
                                <div className="flex flex-col justify-between items-center bg-blue-500/10 p-2 rounded-lg border border-blue-500/20 h-24">
                                    <Tornado className="w-6 h-6 text-blue-300" />
                                    <span className="text-[10px] font-bold text-blue-300 text-center">Vortex</span>
                                    <input type="checkbox" checked={settings.vortex} onChange={(e) => setSettings(s => ({ ...s, vortex: e.target.checked, magnet: false, constellation: false, gravity: false }))} className="accent-blue-500 w-4 h-4" />
                                </div>
                                <div className="flex flex-col justify-between items-center bg-red-500/10 p-2 rounded-lg border border-red-500/20 h-24">
                                    <Magnet className="w-6 h-6 text-red-300" />
                                    <span className="text-[10px] font-bold text-red-300 text-center">Magnet</span>
                                    <input type="checkbox" checked={settings.magnet} onChange={(e) => setSettings(s => ({ ...s, magnet: e.target.checked, vortex: false, constellation: false, gravity: false }))} className="accent-red-500 w-4 h-4" />
                                </div>
                                <div className="flex flex-col justify-between items-center bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20 h-24">
                                    <Network className="w-6 h-6 text-cyan-300" />
                                    <span className="text-[10px] font-bold text-cyan-300 text-center">Constel</span>
                                    <input type="checkbox" checked={settings.constellation} onChange={(e) => setSettings(s => ({ ...s, constellation: e.target.checked, vortex: false, magnet: false, gravity: false }))} className="accent-cyan-500 w-4 h-4" />
                                </div>
                            </div>

                            <div className="flex justify-between items-center bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20">
                                <span className="text-sm font-bold text-indigo-300 flex items-center gap-2"><ArrowDown className="w-4 h-4" /> Gravity Mode</span>
                                <input type="checkbox" checked={settings.gravity} onChange={(e) => setSettings(s => ({ ...s, gravity: e.target.checked, vortex: false, magnet: false, constellation: false }))} className="accent-indigo-500 w-5 h-5" />
                            </div>

                            <div className="pt-2">
                                <label className="text-xs text-gray-400 mb-1 block">Mouse Interaction Intensity</label>
                                <input type="range" min="0" max="45" value={settings.intensity} onChange={(e) => setSettings(s => ({ ...s, intensity: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-blue-500" />
                            </div>

                            <button onClick={copyPhysicsConfig} className="w-full py-3 bg-blue-900/30 border border-blue-500/30 text-blue-300 rounded-lg flex items-center justify-center gap-2 text-xs font-bold hover:bg-blue-900/50 transition">
                                <FileJson className="w-4 h-4" /> Copy Physics Config
                            </button>
                        </div>
                    )}

                    {/* ASSETS TAB */}
                    {activeTab === 'ASSETS' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6">
                            <h2 className="font-bold text-pink-400">Web Assets</h2>

                            {/* Color Picker Section */}
                            <div className="space-y-2">
                                <label className="text-xs text-gray-400">Theme Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={settings.glowColor}
                                        onChange={(e) => {
                                            const c = e.target.value;
                                            setSettings(s => ({ ...s, glowColor: c }));
                                            setPortal(p => ({ ...p, color: c }));
                                        }}
                                        className="h-10 w-14 bg-transparent border-none cursor-pointer"
                                    />
                                    <div className="flex gap-2 flex-wrap">
                                        {palette.map((c, i) => (
                                            <button
                                                key={i}
                                                className="w-8 h-8 rounded-full border border-white/20 hover:scale-110 transition-transform cursor-pointer"
                                                style={{ backgroundColor: c }}
                                                onClick={() => {
                                                    setSettings(s => ({ ...s, glowColor: c }));
                                                    setPortal(p => ({ ...p, color: c }));
                                                    toast.success(`Theme set to ${c}`);
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex justify-between items-center text-xs bg-white/5 p-2 rounded">
                                    <span className="text-gray-400 flex items-center gap-1"><CircleDashed className="w-3 h-3" /> Portal</span>
                                    <input type="checkbox" checked={portal.enabled} onChange={(e) => setPortal(p => ({ ...p, enabled: e.target.checked }))} className="accent-purple-500 w-4 h-4" />
                                </div>
                                <div className="flex justify-between items-center text-xs bg-white/5 p-2 rounded">
                                    <span className="text-gray-400 flex items-center gap-1"><Wallpaper className="w-3 h-3" /> Mesh BG</span>
                                    <input type="checkbox" checked={glass.mesh} onChange={(e) => setGlass(g => ({ ...g, mesh: e.target.checked }))} className="accent-pink-500 w-4 h-4" />
                                </div>
                                <div className="flex justify-between items-center text-xs bg-white/5 p-2 rounded col-span-2">
                                    <span className="text-gray-400 flex items-center gap-1"><BoxSelect className="w-3 h-3" /> Cyber Border</span>
                                    <input type="checkbox" checked={glass.cyber} onChange={(e) => setGlass(g => ({ ...g, cyber: e.target.checked }))} className="accent-green-500 w-4 h-4" />
                                </div>
                            </div>

                            {/* Glassmorphism */}
                            <div className="border-t border-white/10 pt-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="font-bold text-blue-400 flex items-center gap-2"><Droplets className="w-4 h-4" /> Glass</h2>
                                    <input type="checkbox" checked={glass.enabled} onChange={(e) => setGlass(g => ({ ...g, enabled: e.target.checked }))} className="accent-blue-500 w-4 h-4" />
                                </div>
                                {glass.enabled && (
                                    <div className="space-y-4">

                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-gray-400">RGB Split (Chromatic)</span>
                                            <input type="checkbox" checked={glass.rgbSplit} onChange={(e) => setGlass(g => ({ ...g, rgbSplit: e.target.checked }))} className="accent-blue-500 w-4 h-4" />
                                        </div>
                                        <div className="flex justify-between items-center text-xs">
                                            <span className="text-gray-400">Noise Texture</span>
                                            <input type="checkbox" checked={glass.noise} onChange={(e) => setGlass(g => ({ ...g, noise: e.target.checked }))} className="accent-blue-500 w-4 h-4" />
                                        </div>

                                        <input type="text" value={glass.title} onChange={(e) => setGlass(g => ({ ...g, title: e.target.value }))} className="w-full bg-[#222] border border-white/10 rounded px-2 py-1 text-xs text-white" placeholder="Title" />
                                        <button onClick={copyGlassCode} className="w-full py-2 bg-white/5 rounded text-xs">Copy Code</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* RETRO TAB */}
                    {activeTab === 'RETRO' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6">
                            <h2 className="font-bold text-green-400">Retro Studio</h2>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex justify-between items-center bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                                    <span className="text-[10px] text-green-300 font-bold flex items-center gap-1"><Activity className="w-3 h-3" /> Glitch</span>
                                    <input type="checkbox" checked={retro.glitch} onChange={(e) => setRetro(r => ({ ...r, glitch: e.target.checked, dither: false, ascii: false, halftone: false }))} className="accent-green-500 w-5 h-5" />
                                </div>
                                <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg border border-white/20">
                                    <span className="text-[10px] text-gray-300 font-bold flex items-center gap-1"><Grid className="w-3 h-3" /> 1-Bit</span>
                                    <input type="checkbox" checked={retro.dither} onChange={(e) => setRetro(r => ({ ...r, dither: e.target.checked, glitch: false, ascii: false, halftone: false }))} className="accent-white w-5 h-5" />
                                </div>
                            </div>

                            <div className="flex justify-between items-center bg-green-500/5 p-3 rounded-lg border border-green-500/10">
                                <span className="text-sm text-green-400 font-bold flex items-center gap-2"><Binary className="w-4 h-4" /> ASCII Matrix</span>
                                <input type="checkbox" checked={retro.ascii} onChange={(e) => setRetro(r => ({ ...r, ascii: e.target.checked, glitch: false, dither: false, halftone: false }))} className="accent-green-500 w-5 h-5" />
                            </div>
                            <div className="flex justify-between items-center bg-gray-500/10 p-3 rounded-lg border border-gray-500/20 mt-2">
                                <span className="text-sm text-gray-400 font-bold flex items-center gap-2"><CircleDot className="w-4 h-4" /> Halftone</span>
                                <input type="checkbox" checked={retro.halftone} onChange={(e) => setRetro(r => ({ ...r, halftone: e.target.checked, ascii: false, glitch: false, dither: false }))} className="accent-gray-500 w-5 h-5" />
                            </div>

                            <button onClick={downloadRetro} className="w-full py-3 bg-green-900/50 border border-green-500/30 rounded-lg text-sm text-green-200">Download</button>
                        </div>
                    )}

                    {/* MOCKUP TAB */}
                    {activeTab === 'MOCKUP' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6 animate-in slide-in-from-right">
                            <h2 className="font-bold text-orange-400 flex items-center gap-2"><Layout className="w-5 h-5" /> Mockup Studio</h2>
                            <div className="grid grid-cols-3 gap-2">
                                <button onClick={() => setMockup(m => ({ ...m, type: 'PHONE' }))} className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${mockup.type === 'PHONE' ? 'bg-orange-500/20 border-orange-500 text-orange-400' : 'bg-white/5 border-transparent text-gray-500 hover:bg-white/10'}`}><Smartphone className="w-6 h-6" /><span className="text-[10px]">Phone</span></button>
                                <button onClick={() => setMockup(m => ({ ...m, type: 'LAPTOP' }))} className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${mockup.type === 'LAPTOP' ? 'bg-orange-500/20 border-orange-500 text-orange-400' : 'bg-white/5 border-transparent text-gray-500 hover:bg-white/10'}`}><Laptop className="w-6 h-6" /><span className="text-[10px]">Laptop</span></button>
                                <button onClick={() => setMockup(m => ({ ...m, type: 'BROWSER' }))} className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${mockup.type === 'BROWSER' ? 'bg-orange-500/20 border-orange-500 text-orange-400' : 'bg-white/5 border-transparent text-gray-500 hover:bg-white/10'}`}><Layout className="w-6 h-6" /><span className="text-[10px]">Browser</span></button>
                            </div>

                            <div className="flex justify-between items-center bg-orange-500/10 p-3 rounded-lg border border-orange-500/20">
                                <span className="text-sm text-orange-400 font-bold flex items-center gap-2"><Move3d className="w-4 h-4" /> 3D Tilt</span>
                                <input type="checkbox" checked={mockup.tilt} onChange={(e) => setMockup(m => ({ ...m, tilt: e.target.checked }))} className="accent-orange-500 w-5 h-5" />
                            </div>

                            <div className="flex justify-between items-center bg-purple-500/10 p-3 rounded-lg border border-purple-500/20">
                                <span className="text-sm text-purple-400 font-bold flex items-center gap-2"><Palette className="w-4 h-4" /> Dynamic BG</span>
                                <input type="checkbox" checked={mockup.dynamicBg} onChange={(e) => setMockup(m => ({ ...m, dynamicBg: e.target.checked }))} className="accent-purple-500 w-5 h-5" />
                            </div>
                            <div className="flex justify-between items-center bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                                <span className="text-sm text-blue-400 font-bold flex items-center gap-2"><FlipVertical className="w-4 h-4" /> Reflection</span>
                                <input type="checkbox" checked={mockup.reflection} onChange={(e) => setMockup(m => ({ ...m, reflection: e.target.checked }))} className="accent-blue-500 w-5 h-5" />
                            </div>
                        </div>
                    )}

                    {/* HERO TAB */}
                    {activeTab === 'HERO' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6 animate-in slide-in-from-right">
                            <div className="flex items-center justify-between">
                                <h2 className="font-bold text-blue-400 flex items-center gap-2"><LayoutTemplate className="w-5 h-5" /> Instant Hero</h2>
                                <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Beta</span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 p-2 bg-black/20 rounded-xl mb-4">
                                <button onClick={() => setHero(h => ({ ...h, layout: 'SPLIT' }))} className={`p-2 rounded-lg text-xs font-bold transition-all ${hero.layout === 'SPLIT' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>SPLIT</button>
                                <button onClick={() => setHero(h => ({ ...h, layout: 'CENTER' }))} className={`p-2 rounded-lg text-xs font-bold transition-all ${hero.layout === 'CENTER' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>CENTER</button>
                                <button onClick={() => setHero(h => ({ ...h, layout: 'DIAGONAL' }))} className={`p-2 rounded-lg text-xs font-bold transition-all ${hero.layout === 'DIAGONAL' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>DIAGONAL</button>
                            </div>

                            <div className="grid grid-cols-4 gap-2 mb-4">
                                <button onClick={() => setHero(h => ({ ...h, timer: !h.timer }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.timer ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Timer className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Timer</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, borderBeam: !h.borderBeam }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.borderBeam ? 'bg-purple-500/20 border-purple-500 text-purple-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Frame className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Beam</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, badge: !h.badge }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.badge ? 'bg-pink-500/20 border-pink-500 text-pink-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Award className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Badge</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, socialProof: !h.socialProof }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.socialProof ? 'bg-green-500/20 border-green-500 text-green-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Users className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Social</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, gradientText: !h.gradientText }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.gradientText ? 'bg-orange-500/20 border-orange-500 text-orange-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Highlighter className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Grad</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, secondaryCta: !h.secondaryCta }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.secondaryCta ? 'bg-blue-500/20 border-blue-500 text-blue-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Play className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">2nd CTA</span>
                                </button>
                                <button onClick={() => setHero(h => ({ ...h, typing: !h.typing }))} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${hero.typing ? 'bg-cyan-500/20 border-cyan-500 text-cyan-500' : 'bg-white/5 border-white/10 text-gray-500 hover:bg-white/10'}`}>
                                    <Keyboard className="w-5 h-5 mb-1" />
                                    <span className="text-[9px] font-bold uppercase">Type</span>
                                </button>
                            </div>
                            <input type="text" value={hero.headline} onChange={(e) => setHero(h => ({ ...h, headline: e.target.value }))} className="w-full bg-[#222] border border-white/10 rounded px-2 py-2 text-sm text-white mb-2" placeholder="Headline" />
                            <input type="text" value={hero.subtext} onChange={(e) => setHero(h => ({ ...h, subtext: e.target.value }))} className="w-full bg-[#222] border border-white/10 rounded px-2 py-2 text-sm text-white mb-2" placeholder="Subtext" />
                            <input type="text" value={hero.cta} onChange={(e) => setHero(h => ({ ...h, cta: e.target.value }))} className="w-full bg-[#222] border border-white/10 rounded px-2 py-2 text-sm text-white mb-2" placeholder="CTA Button" />
                            <button onClick={copyHeroCode} className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold text-sm">Copy Code</button>
                        </div>
                    )}

                    {/* FILTERS TAB */}
                    {activeTab === 'FILTERS' && (
                        <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6 animate-in slide-in-from-right">
                            <h2 className="font-bold text-indigo-400 flex items-center gap-2"><Sliders className="w-5 h-5" /> Image Filters</h2>

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Brightness</span>
                                        <span>{filters.brightness}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={filters.brightness} onChange={(e) => setFilters(f => ({ ...f, brightness: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Contrast</span>
                                        <span>{filters.contrast}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={filters.contrast} onChange={(e) => setFilters(f => ({ ...f, contrast: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Saturation</span>
                                        <span>{filters.saturation}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={filters.saturation} onChange={(e) => setFilters(f => ({ ...f, saturation: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Grayscale</span>
                                        <span>{filters.grayscale}%</span>
                                    </div>
                                    <input type="range" min="0" max="100" value={filters.grayscale} onChange={(e) => setFilters(f => ({ ...f, grayscale: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Sepia</span>
                                        <span>{filters.sepia}%</span>
                                    </div>
                                    <input type="range" min="0" max="100" value={filters.sepia} onChange={(e) => setFilters(f => ({ ...f, sepia: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-400">
                                        <span>Blur</span>
                                        <span>{filters.blur}px</span>
                                    </div>
                                    <input type="range" min="0" max="50" step="1" value={filters.blur} onChange={(e) => setFilters(f => ({ ...f, blur: parseInt(e.target.value) }))} className="w-full h-2 bg-gray-800 rounded-lg accent-indigo-500" />
                                </div>

                                <button onClick={() => setFilters({ brightness: 100, contrast: 100, saturation: 100, grayscale: 0, sepia: 0, blur: 0 })} className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-400 flex items-center justify-center gap-2">
                                    <RotateCcw className="w-3 h-3" /> Reset Filters
                                </button>

                                <button onClick={downloadFilteredImage} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition shadow-lg shadow-indigo-500/20">
                                    <Download className="w-4 h-4" /> Download Filtered Image
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </main >
        </div >
    );
}
