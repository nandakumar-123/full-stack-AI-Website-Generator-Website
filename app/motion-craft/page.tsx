"use client";
import React, { useRef, useState, useEffect, useId } from 'react';
import Header from '../_components/Header';
import Webcam from 'react-webcam';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import {
    Clapperboard, Video, StopCircle, Play, Wand2, Layers, ScanFace, Check, Settings2, Download,
    Upload, Camera, Music, Type, Plus, StepBack, StepForward, Palette, Sliders, Type as TypeIcon,
    Smartphone, Monitor, Square, Ratio, Sparkles, CloudRain, Snowflake, Zap, Activity,
    Move3d, RotateCw, FlipHorizontal, FastForward, Speaker, Ghost, Aperture, AlertTriangle,
    Scissors, Gauge, Pipette, Maximize, Grid, Film, BoxSelect, Music4, Clock, Eye,
    Tv, Image as ImageIcon, Divide, Sun, Thermometer, Copy, Crop, Timer, PaintBucket,
    BarChart3, Mic2, Hexagon, Component, Droplets, AudioWaveform,
    VolumeX, Volume2, Trash2, CheckCircle2, Beaker, Layout // Added icons
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Particle Interface
interface Particle {
    x: number;
    y: number;
    speed: number;
    size: number;
    oscillation?: number;
}

const MotionCraftPage = () => {
    const webcamRef = useRef<Webcam>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ghostBufferRef = useRef<HTMLCanvasElement[]>([]);
    const histogramRef = useRef<HTMLCanvasElement>(null);

    // Core State
    const [videoSource, setVideoSource] = useState<'webcam' | 'file' | 'none'>('none');
    const [uploadedVideoSrc, setUploadedVideoSrc] = useState<string | null>(null);
    const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

    // Timeline State
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const timelineRef = useRef<HTMLDivElement>(null);

    // Tools State
    const [activeTab, setActiveTab] = useState('pro'); // Default to Pro Tools
    const [activeEffect, setActiveEffect] = useState('none');

    // Manual Edit State
    const [playbackSpeed, setPlaybackSpeed] = useState(1);
    const [transform, setTransform] = useState({ rotate: 0, scale: 1, flipH: false, flipV: false });
    const [volume, setVolume] = useState(100);

    // --- PROFESSIONAL FEATURES STATE ---

    // 1. Color Grading (Lift/Gamma/Gain approximation)
    const [colorGrade, setColorGrade] = useState({
        shadows: '#000000', midtones: '#808080', highlights: '#ffffff', saturation: 100, contrast: 100, brightness: 100
    });
    // Premiere Pro: White Balance
    const [whiteBalance, setWhiteBalance] = useState({ temp: 0, tint: 0 }); // -100 to 100

    // 2. Geometry & Cinematic
    const [kenBurns, setKenBurns] = useState(false);
    const [cinemaGuide, setCinemaGuide] = useState('none'); // '2.35', '1.85', 'grid'
    const [lensDistortion, setLensDistortion] = useState(0); // 0 to 1
    const [kaleidoscope, setKaleidoscope] = useState(false);

    // Premiere Pro: Crop
    const [crop, setCrop] = useState({ top: 0, bottom: 0, left: 0, right: 0 }); // percents

    // 3. Pro Tools
    const [chromaKey, setChromaKey] = useState({ enabled: false, color: '#00ff00', threshold: 50 });
    const [blurAmount, setBlurAmount] = useState(0);
    const [filmGrain, setFilmGrain] = useState(0);
    const [vignetteIntensity, setVignetteIntensity] = useState(0);
    const [showTimecode, setShowTimecode] = useState(false);
    const [showAudioViz, setShowAudioViz] = useState(false);

    // 4. EXTRAS (New)
    const [pixelate, setPixelate] = useState(1); // 1 = none, >1 = block size
    const [invert, setInvert] = useState(false);
    const [crtScanlines, setCrtScanlines] = useState(false);
    const [chromaticAberration, setChromaticAberration] = useState(0);

    // Premiere Pro: Effects
    const [posterizeTime, setPosterizeTime] = useState(0); // 0 = native, >0 = target fps
    const [replicate, setReplicate] = useState(1); // 1 = 1x1, 2 = 2x2, 3 = 3x3
    const [channelMixer, setChannelMixer] = useState('normal'); // 'normal', 'swapRB', 'mono'

    // World Class FX
    const [ghostTrails, setGhostTrails] = useState(false); // Echo effect
    const [slitScan, setSlitScan] = useState(false); // Time Displacement
    const [textAnim, setTextAnim] = useState('none'); // 'typewriter', 'pulse', 'slide'
    const [cinematicLook, setCinematicLook] = useState('none'); // 'tealOrange', 'matrix', 'noir', 'vintage'
    const [textOverlay, setTextOverlay] = useState({ text: "MotionCraft", x: 640, y: 600, color: "#ffffff", enabled: false, font: 'Inter', bg: false, shadow: false });

    // DaVinci Resolve Pack
    const [colorBoost, setColorBoost] = useState(0); // Smart Vibrance
    const [colorOffset, setColorOffset] = useState({ r: 0, g: 0, b: 0 }); // Offset Wheel
    const [showHistogram, setShowHistogram] = useState(false); // Scopes
    const [fusionGlow, setFusionGlow] = useState(0); // Bloom
    const [fusionRays, setFusionRays] = useState(0); // Light Rays
    const [fusionEdge, setFusionEdge] = useState(false); // Edge Detect
    const [fusionMist, setFusionMist] = useState(0); // Mist
    const [oldFilm, setOldFilm] = useState(false); // Old Film Scratches
    const [mirrorMode, setMirrorMode] = useState(false); // Simple Mirror
    const [audioEQ, setAudioEQ] = useState({ low: 0, mid: 0, high: 0 }); // 3-Band EQ
    const [stereoWidth, setStereoWidth] = useState(0); // -1 to 1

    // Super Pack (Client-Side FX)
    const [audioReactive, setAudioReactive] = useState(false); // Music Video Pulse
    const [underwater, setUnderwater] = useState(false); // Ripple Distortion
    const [halftone, setHalftone] = useState(false); // Comic Book Dot Pattern

    // --- MEGA EXPANSION PACK ---
    // 1. Pro Color Studio
    const [colorTemp, setColorTemp] = useState(0); // -100 to 100
    const [colorTint, setColorTint] = useState(0); // -100 to 100
    const [hueRotate, setHueRotate] = useState(0); // 0 to 360
    const [sepia, setSepia] = useState(0); // 0 to 1
    const [grayscale, setGrayscale] = useState(0); // 0 to 1
    const [invertLuma, setInvertLuma] = useState(false); // Solarize
    const [technicolor, setTechnicolor] = useState(false); // 3-Strip
    const [polaroid, setPolaroid] = useState(false);
    const [vintageFade, setVintageFade] = useState(0); // Lift blacks

    // 2. Creative Lab
    const [vignetteColor, setVignetteColor] = useState('black'); // 'black' or 'white'
    const [glitchIntensity, setGlitchIntensity] = useState(0); // 0 to 100
    const [noiseGrain, setNoiseGrain] = useState(0); // 0 to 100
    const [emboss, setEmboss] = useState(false);
    const [edgeWeave, setEdgeWeave] = useState(false); // Stylized edge
    const [posterizeLevels, setPosterizeLevels] = useState(0); // 0 (off) to 10 (extreme)
    const [mosaic, setMosaic] = useState(0); // 0 to 50
    const [rgbSplit, setRgbSplit] = useState(0); // Chromatic scale

    // 3. Time & Space
    const [rotate90, setRotate90] = useState(0); // 0, 90, 180, 270
    const [manualZoom, setManualZoom] = useState(1); // 1 to 5
    const [panX, setPanX] = useState(0);
    const [panY, setPanY] = useState(0);

    // 4. Cinematic Overlays
    const [letterbox, setLetterbox] = useState('none'); // '2.35', '4:3', '1:1'
    const [vcrOverlay, setVcrOverlay] = useState(false);
    const [frameBorder, setFrameBorder] = useState('none'); // 'simple', 'film'

    // Video Settings
    const [aspectRatio, setAspectRatio] = useState('16:9');
    const [resolution, setResolution] = useState('HD');
    const [videoSize, setVideoSize] = useState({ width: 1280, height: 720 });
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false); // Remove Original Audio
    const [externalAudioSrc, setExternalAudioSrc] = useState<string | null>(null); // External Audio
    const [externalVolume, setExternalVolume] = useState(100);


    // --- Social Media & Background Pack ---
    const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
    const [stickers, setStickers] = useState<{ id: number, src: string, x: number, y: number, scale: number }[]>([]);
    const [activeSocialFilter, setActiveSocialFilter] = useState('none');
    // Filters: timeWarp, nightVision, vhs2, thermal, xray, neon, cartoon, sketch, gameboy, cybergrid, badTV, monitorRGB, blueprint, drunk, scanline, ascii, pixelSort, chromaRamp, embossColor, edgeGlow

    // Auto-Moves State
    const [autoMove, setAutoMove] = useState('none'); // crashZoom, heartbeat, drift

    // Export State
    const [isRecording, setIsRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    // --- Smart Vision State (Simulated AI) ---
    const [smartEnhance, setSmartEnhance] = useState(false); // Auto Contrast/Color
    const [tiltShift, setTiltShift] = useState(false); // Blur top/bottom
    const [asciiMode, setAsciiMode] = useState(false); // Matrix Text
    const [pixelSorter, setPixelSorter] = useState(false); // Glitch Sort
    const [focusPeaking, setFocusPeaking] = useState(false); // Edge Green Highlight

    // Refs
    const fileInputRef = useRef<HTMLInputElement>(null);
    const externalAudioInputRef = useRef<HTMLInputElement>(null);
    const backgroundInputRef = useRef<HTMLInputElement>(null);
    const stickerInputRef = useRef<HTMLInputElement>(null);

    // Media Refs
    const uploadedVideoRef = useRef<HTMLVideoElement>(null);
    const externalAudioRef = useRef<HTMLAudioElement>(null);
    const backgroundImageRef = useRef<HTMLImageElement | null>(null); // For background rendering
    const stickersRef = useRef<HTMLImageElement[]>([]); // Cache loaded sticker images

    const particlesRef = useRef<Particle[]>([]);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const audioSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
    // Fairlight Audio Nodes
    const lowShelfRef = useRef<BiquadFilterNode | null>(null);
    const midPeakingRef = useRef<BiquadFilterNode | null>(null);
    const highShelfRef = useRef<BiquadFilterNode | null>(null);
    const pannerRef = useRef<StereoPannerNode | null>(null);
    const gainRef = useRef<GainNode | null>(null);

    // --- Handlers for Social Pack ---
    const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setBackgroundImage(url);
            const img = new Image();
            img.src = url;
            backgroundImageRef.current = img;
        }
    };

    const handleStickerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            const id = Date.now();
            setStickers(prev => [...prev, { id, src: url, x: 100, y: 100, scale: 0.5 }]);
            // Cache image for canvas
            const img = new Image();
            img.src = url;
            // Store in a map or array? array of images doesn't map to IDs easily without an object wrapper
            // Simplified: we will create the Image object on the fly in render if needed, or better, keep a parallel cache?
            // For now, let's attach the HTMLImageElement to the sticker object itself in a Ref map
            // Actually, we can just let the browser cache handle it if we create new Image() each frame? No, bad per.
            // Better: Add to stickersRef
            stickersRef.current.push(img);
        }
    };

    // --- Video Export Handlers ---
    const handleStartExport = () => {
        const canvas = document.querySelector('canvas');
        if (!canvas) return;

        // Reset to start
        if (uploadedVideoRef.current) {
            uploadedVideoRef.current.currentTime = 0;
            uploadedVideoRef.current.play();
        }
        setIsPlaying(true);

        const stream = canvas.captureStream(30); // 30 FPS
        chunksRef.current = [];

        // Mix Audio? Simplified: just video for now or try capture audio context
        // If we want audio, we need to connect audioContext destination
        let finalStream = stream;

        // Optional: Add audio track from audio context if available
        if (audioContextRef.current && gainRef.current) {
            const dest = audioContextRef.current.createMediaStreamDestination();
            gainRef.current.connect(dest);
            if (dest.stream.getAudioTracks().length > 0) {
                finalStream = new MediaStream([...stream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
            }
        }

        const recorder = new MediaRecorder(finalStream, { mimeType: 'video/webm; codecs=vp9' });

        recorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
        };

        recorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `motioncraft_export_${Date.now()}.webm`;
            a.click();
            URL.revokeObjectURL(url);
            setIsRecording(false);
        };

        recorder.start();
        setIsRecording(true);
        mediaRecorderRef.current = recorder;
    };

    const handleStopExport = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
            if (uploadedVideoRef.current) uploadedVideoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const lastDrawTimeRef = useRef(0);
    const startTimeRef = useRef(Date.now());
    const slitScanYRef = useRef(0);
    const slitScanCanvasRef = useRef<HTMLCanvasElement | null>(null);

    // --- AUDIO INIT & EQ ---
    useEffect(() => {
        if (!uploadedVideoRef.current || videoSource !== 'file') return;

        const initAudio = async () => {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
            const actx = audioContextRef.current;

            if (!audioSourceRef.current) {
                try {
                    // 1. Create Source
                    audioSourceRef.current = actx.createMediaElementSource(uploadedVideoRef.current as HTMLMediaElement);

                    // 2. Create FX Nodes (Fairlight)
                    lowShelfRef.current = actx.createBiquadFilter();
                    lowShelfRef.current.type = 'lowshelf';
                    lowShelfRef.current.frequency.value = 320;

                    midPeakingRef.current = actx.createBiquadFilter();
                    midPeakingRef.current.type = 'peaking';
                    midPeakingRef.current.frequency.value = 1000;
                    midPeakingRef.current.Q.value = 0.5;

                    highShelfRef.current = actx.createBiquadFilter();
                    highShelfRef.current.type = 'highshelf';
                    highShelfRef.current.frequency.value = 3200;

                    pannerRef.current = actx.createStereoPanner(); // Stereo Width

                    gainRef.current = actx.createGain(); // Volume

                    analyserRef.current = actx.createAnalyser();
                    analyserRef.current.fftSize = 256;

                    // 3. Chain: Source -> Low -> Mid -> High -> Panner -> Gain -> Analyser -> Dest
                    audioSourceRef.current
                        .connect(lowShelfRef.current)
                        .connect(midPeakingRef.current)
                        .connect(highShelfRef.current)
                        .connect(pannerRef.current)
                        .connect(gainRef.current)
                        .connect(analyserRef.current)
                        .connect(actx.destination);

                } catch (e) {
                    console.warn("Audio Context Error (Cross-origin issue likely):", e);
                }
            }

            // Apply Params
            if (lowShelfRef.current) lowShelfRef.current.gain.value = audioEQ.low;
            if (midPeakingRef.current) midPeakingRef.current.gain.value = audioEQ.mid;
            if (highShelfRef.current) highShelfRef.current.gain.value = audioEQ.high;
            if (pannerRef.current) pannerRef.current.pan.value = stereoWidth;
            if (gainRef.current) gainRef.current.gain.value = volume / 100;

        };
        initAudio();
    }, [videoSource, audioEQ, stereoWidth, volume, showAudioViz]);


    // --- HANDLERS ---
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setUploadedVideoSrc(url);
            setUploadedFileName(file.name);
            setVideoSource('file');
            setIsPlaying(true);
            setCurrentTime(0);
            setDuration(0);
            // Reset Tools
            setPlaybackSpeed(1);
            setTransform({ rotate: 0, scale: 1, flipH: false, flipV: false });
            slitScanYRef.current = 0;
            startTimeRef.current = Date.now();
        }
    };

    const handleVideoMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
        setDuration(e.currentTarget.duration);
    };

    const handleVideoTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
        setCurrentTime(e.currentTarget.currentTime);
    };

    // Apply Cinematic Look Presets
    const applyCinematicLook = (look: string) => {
        setCinematicLook(look);
        switch (look) {
            case 'tealOrange':
                setColorGrade({ shadows: '#00334d', midtones: '#808080', highlights: '#ff9900', saturation: 110, contrast: 110, brightness: 100 });
                setWhiteBalance({ temp: 10, tint: 0 });
                break;
            case 'matrix':
                setColorGrade({ shadows: '#001a00', midtones: '#004d00', highlights: '#ccffcc', saturation: 80, contrast: 120, brightness: 90 });
                setWhiteBalance({ temp: 0, tint: 20 });
                break;
            case 'noir':
                setColorGrade({ shadows: '#000000', midtones: '#808080', highlights: '#ffffff', saturation: 0, contrast: 130, brightness: 100 });
                setVignetteIntensity(70);
                setFilmGrain(40);
                break;
            case 'vintage':
                setColorGrade({ shadows: '#2b1d0e', midtones: '#808080', highlights: '#fff8e7', saturation: 70, contrast: 90, brightness: 105 });
                setVignetteIntensity(40);
                setFilmGrain(20);
                break;
            case 'cyberpunk':
                setColorGrade({ shadows: '#2b002b', midtones: '#008080', highlights: '#ff00ff', saturation: 130, contrast: 120, brightness: 110 });
                setWhiteBalance({ temp: -20, tint: 30 });
                break;
            case 'sepia':
                setColorGrade({ shadows: '#3b2a1a', midtones: '#806040', highlights: '#e6d8ad', saturation: 60, contrast: 90, brightness: 100 });
                setLensDistortion(0);
                break;
            case 'bwHigh':
                setColorGrade({ shadows: '#000000', midtones: '#808080', highlights: '#ffffff', saturation: 0, contrast: 150, brightness: 110 });
                setFilmGrain(50);
                break;
            default: // none
                setColorGrade({ shadows: '#000000', midtones: '#808080', highlights: '#ffffff', saturation: 100, contrast: 100, brightness: 100 });
                setWhiteBalance({ temp: 0, tint: 0 });
                setVignetteIntensity(0);
                setFilmGrain(0);
                break;
        }
    }



    useEffect(() => {
        if (uploadedVideoRef.current && uploadedVideoSrc) {
            uploadedVideoRef.current.load();
            const playPromise = uploadedVideoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.error("Auto-play failed:", error);
                });
            }
        }
    }, [uploadedVideoSrc]);

    useEffect(() => {
        if (uploadedVideoRef.current) uploadedVideoRef.current.playbackRate = playbackSpeed;
    }, [playbackSpeed]);

    useEffect(() => {
        if (externalAudioRef.current) {
            externalAudioRef.current.volume = externalVolume / 100;
        }
    }, [externalVolume]);


    const formatTime = (time: number) => {
        if (!time || isNaN(time)) return "00:00";
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };

    const formatTimecode = (time: number) => {
        if (!time || isNaN(time)) return "00:00:00:00";
        const hours = Math.floor(time / 3600);
        const min = Math.floor((time % 3600) / 60);
        const sec = Math.floor(time % 60);
        const frame = Math.floor((time % 1) * 30);
        return `${hours.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}:${frame.toString().padStart(2, '0')}`;
    }

    const handleSnapshot = () => {
        const canvas = canvasRef.current;
        if (canvas) {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `motioncraft-snapshot-${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
        }
    }

    const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (videoSource === 'file' && uploadedVideoRef.current && duration > 0) {
            const rect = timelineRef.current?.getBoundingClientRect();
            if (rect) {
                const x = e.clientX - rect.left;
                const percent = Math.max(0, Math.min(1, x / rect.width));
                uploadedVideoRef.current.currentTime = percent * duration;
                setCurrentTime(percent * duration);
            }
        }
    };

    useEffect(() => {
        let w = 1280; let h = 720;
        const base = resolution === 'FHD' ? 1080 : 720;
        switch (aspectRatio) {
            case '16:9': h = base; w = Math.ceil(h * (16 / 9)); break;
            case '9:16': w = base; h = Math.ceil(w * (16 / 9)); break;
            case '1:1': w = base; h = base; break;
            case '4:5': w = base; h = Math.ceil(w * (5 / 4)); break;
        }
        setVideoSize({ width: w, height: h });
        setTextOverlay(prev => ({ ...prev, x: w / 2, y: h - (h / 10) }));
    }, [aspectRatio, resolution]);

    // MAIN RENDER LOOP
    useEffect(() => {
        let animationFrameId: number;

        // Init Particles
        // Init Particles - DEBUG COMMENT OUT
        /*
        if (activeEffect === 'rain' || activeEffect === 'snow' || activeEffect === 'particles') {
            if (particlesRef.current.length === 0) {
                const count = activeEffect === 'particles' ? 50 : 200;
                for (let i = 0; i < count; i++) {
                    particlesRef.current.push({ x: Math.random() * videoSize.width, y: Math.random() * videoSize.height, speed: Math.random() * 5 + 2, size: Math.random() * 3 + 1, oscillation: Math.random() * Math.PI * 2 });
                }
            }
        } else if (activeEffect !== 'none' && particlesRef.current.length > 0 && activeEffect !== 'shake' && activeEffect !== 'vignette') {
            particlesRef.current = [];
        }
        */

        function render() {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d', { willReadFrequently: true }); // optimize for pixel manip

            let video: HTMLVideoElement | null = null;
            let isReady = false;

            // Safer Video Check
            if (videoSource === 'webcam' && webcamRef.current && webcamRef.current.video && webcamRef.current.video.readyState === 4) {
                video = webcamRef.current.video; isReady = true;
            } else if (videoSource === 'file' && uploadedVideoRef.current && uploadedVideoRef.current.readyState >= 2) {
                video = uploadedVideoRef.current; isReady = true;
            }

            // Posterize Time Logic (Premiere Pro)
            if (posterizeTime > 0) {
                const interval = 1000 / posterizeTime;
                if (Date.now() - lastDrawTimeRef.current < interval) {
                    animationFrameId = requestAnimationFrame(render);
                    return;
                }
                lastDrawTimeRef.current = Date.now();
            }

            if (canvas && ctx) {
                // 0. Base Cleanup
                ctx.fillStyle = '#000';
                ctx.fillRect(0, 0, canvas.width, canvas.height);


                if (video && isReady && video.videoWidth > 0 && video.videoHeight > 0) {
                    // 1. Calculate Geometry
                    const scaleFill = Math.min(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
                    const drawW = video.videoWidth * scaleFill;
                    const drawH = video.videoHeight * scaleFill;
                    const drawX = (canvas.width - drawW) / 2;
                    const drawY = (canvas.height - drawH) / 2;

                    // --- Auto-Moves (Social Pack) ---
                    const t = Date.now() / 1000;
                    let autoScale = 1;
                    let autoTranslateX = 0;
                    let autoTranslateY = 0;

                    if (autoMove === 'crashZoom') {
                        const beat = (Date.now() % 500) / 500;
                        autoScale = 1 + beat * 0.5;
                    } else if (autoMove === 'heartbeat') {
                        const beat = Math.abs(Math.sin(t * 5));
                        autoScale = 1 + beat * 0.1;
                    } else if (autoMove === 'drift') {
                        autoTranslateX = Math.sin(t) * 50;
                        autoTranslateY = Math.cos(t * 0.5) * 30;
                    }

                    // 4. Filters & Grading Setup
                    let filterStr = `brightness(${colorGrade.brightness}%) contrast(${colorGrade.contrast}%) saturate(${colorGrade.saturation + colorBoost}%) `;
                    if (blurAmount > 0) filterStr += `blur(${blurAmount}px) `;
                    if (hueRotate !== 0) filterStr += `hue-rotate(${hueRotate}deg) `;
                    if (sepia > 0) filterStr += `sepia(${sepia * 100}%) `;
                    if (grayscale > 0) filterStr += `grayscale(${grayscale * 100}%) `;
                    if (technicolor) filterStr += `saturate(150%) contrast(120%) `;
                    if (polaroid) filterStr += `sepia(30%) contrast(110%) brightness(110%) `;
                    if (vintageFade > 0) filterStr += `brightness(${100 + vintageFade * 10}%) contrast(${100 - vintageFade * 10}%) `;
                    if (invert || invertLuma) filterStr += `invert(100%) `;

                    if (activeSocialFilter !== 'none') {
                        switch (activeSocialFilter) {
                            case 'thermal': filterStr += 'invert(100%) hue-rotate(180deg) saturate(300%) contrast(150%) '; break;
                            case 'xray': filterStr += 'invert(100%) grayscale(100%) contrast(150%) '; break;
                            case 'neon': filterStr += 'saturate(500%) contrast(200%) brightness(150%) hue-rotate(90deg) '; break;
                            case 'cartoon': filterStr += 'saturate(200%) contrast(150%) '; break;
                            case 'nightVision': filterStr += 'sepia(100%) hue-rotate(90deg) saturate(300%) contrast(80%) brightness(120%) '; break;
                            case 'vhs2': filterStr += 'contrast(150%) saturate(200%) hue-rotate(-20deg) blur(1px) '; break;
                            case 'drunk':
                                autoTranslateX += Math.sin(Date.now() / 200) * 20;
                                filterStr += `blur(${Math.abs(Math.sin(Date.now() / 1000)) * 10}px) `;
                                break;
                            case 'gameboy': filterStr += 'grayscale(100%) contrast(200%) brightness(110%) sepia(100%) hue-rotate(60deg) saturate(300%) '; break;
                            case 'blueprint': filterStr += 'invert(100%) grayscale(100%) sepia(100%) hue-rotate(180deg) saturate(300%) '; break;
                            case 'cybergrid': filterStr += 'hue-rotate(180deg) contrast(200%) invert(50%) '; break;
                        }
                    }

                    if (smartEnhance) filterStr += 'contrast(120%) saturate(130%) brightness(105%) ';

                    ctx.filter = filterStr;

                    // --- Replicate (Grid) Logic ---
                    const count = replicate; // 1, 2, 3
                    const cellW = canvas.width / count;
                    const cellH = canvas.height / count;

                    for (let row = 0; row < count; row++) {
                        for (let col = 0; col < count; col++) {
                            ctx.save();

                            // Cell Center
                            const cx = cellW * col + cellW / 2;
                            const cy = cellH * row + cellH / 2;

                            ctx.translate(cx, cy);

                            // Apply Auto and Manual Transforms
                            const combinedScale = transform.scale * autoScale * manualZoom;
                            const combinedX = autoTranslateX + panX;
                            const combinedY = autoTranslateY + panY;

                            if (activeEffect === 'shake') ctx.translate((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);

                            ctx.translate(combinedX, combinedY);
                            ctx.rotate((transform.rotate * Math.PI) / 180);
                            ctx.scale(combinedScale * (transform.flipH ? -1 : 1), combinedScale * (transform.flipV ? -1 : 1));

                            // Scale down to fit cell based on original aspect video
                            const cScale = Math.min(cellW / video.videoWidth, cellH / video.videoHeight);
                            const cDrawW = video.videoWidth * cScale;
                            const cDrawH = video.videoHeight * cScale;

                            // Draw centered in cell
                            ctx.drawImage(video, -cDrawW / 2, -cDrawH / 2, cDrawW, cDrawH);

                            if (chromaticAberration > 0) {
                                ctx.globalAlpha = 0.5;
                                ctx.drawImage(video, -cDrawW / 2 + chromaticAberration, -cDrawH / 2, cDrawW, cDrawH);
                                ctx.drawImage(video, -cDrawW / 2 - chromaticAberration, -cDrawH / 2, cDrawW, cDrawH);
                                ctx.globalAlpha = 1.0;
                            }

                            ctx.restore();
                        }
                    }
                    ctx.filter = 'none';

                    // --- Smart Vision Overlay Features ---
                    if (tiltShift) {
                        ctx.save();
                        const blurHeight = canvas.height * 0.2;
                        ctx.filter = 'blur(6px)';
                        ctx.drawImage(canvas, 0, 0, canvas.width, blurHeight, 0, 0, canvas.width, blurHeight);
                        ctx.drawImage(canvas, 0, canvas.height - blurHeight, canvas.width, blurHeight, 0, canvas.height - blurHeight, canvas.width, blurHeight);
                        ctx.restore();
                    }
                }

                // --- CROP (Post-Transform) ---
                // Premiere Pro Style Crop: Masks edges
                if (crop.top > 0 || crop.bottom > 0 || crop.left > 0 || crop.right > 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'destination-in';
                    ctx.fillStyle = 'black';
                    const cropX = (crop.left / 100) * canvas.width;
                    const cropY = (crop.top / 100) * canvas.height;
                    const cropW = canvas.width - ((crop.left + crop.right) / 100) * canvas.width;
                    const cropH = canvas.height - ((crop.top + crop.bottom) / 100) * canvas.height;
                    ctx.fillRect(cropX, cropY, cropW, cropH);
                    ctx.restore();
                }

                // --- White Balance & Offset (Lumetri/DaVinci) ---
                if (whiteBalance.temp !== 0 || whiteBalance.tint !== 0 || colorOffset.r !== 0 || colorOffset.g !== 0 || colorOffset.b !== 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'overlay';
                    // Apply WB
                    // ... (Existing WB code) ...
                    // Temp: Orange (Warm) / Blue (Cool)
                    if (whiteBalance.temp > 0) { ctx.fillStyle = `rgba(255, 160, 0, ${whiteBalance.temp / 200})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
                    else if (whiteBalance.temp < 0) { ctx.fillStyle = `rgba(0, 100, 255, ${Math.abs(whiteBalance.temp) / 200})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }

                    if (whiteBalance.tint > 0) { ctx.fillStyle = `rgba(255, 0, 255, ${whiteBalance.tint / 200})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
                    else if (whiteBalance.tint < 0) { ctx.fillStyle = `rgba(0, 255, 0, ${Math.abs(whiteBalance.tint) / 200})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }

                    // Apply Offset (Solid overlay with low opacity)
                    if (colorOffset.r > 0) { ctx.fillStyle = `rgba(255,0,0, ${colorOffset.r / 100})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
                    if (colorOffset.g > 0) { ctx.fillStyle = `rgba(0,255,0, ${colorOffset.g / 100})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
                    if (colorOffset.b > 0) { ctx.fillStyle = `rgba(0,0,255, ${colorOffset.b / 100})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
                    ctx.restore();
                }

                // --- Channel Mixer (Premiere Pro) ---
                if (channelMixer !== 'normal' || chromaKey.enabled || pixelate > 1 || showHistogram) {
                    const frameData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = frameData.data;

                    // Scopes: Histogram Calculation
                    const histR = new Array(256).fill(0);
                    const histG = new Array(256).fill(0);
                    const histB = new Array(256).fill(0);
                    let step = 4 * 10; // Sample every 10th pixel for perf

                    // Channel Swap
                    if (channelMixer === 'swapRB') {
                        for (let i = 0; i < data.length; i += 4) {
                            const r = data[i]; data[i] = data[i + 2]; data[i + 2] = r;
                            if (showHistogram && i % step === 0) { histR[data[i]]++; histG[data[i + 1]]++; histB[data[i + 2]]++; }
                        }
                    } else if (showHistogram) {
                        for (let i = 0; i < data.length; i += step) {
                            histR[data[i]]++; histG[data[i + 1]]++; histB[data[i + 2]]++;
                        }
                    }

                    // Clean pixels for Chroma Key
                    if (chromaKey.enabled) {
                        const targetRGB = hexToRgb(chromaKey.color);
                        if (targetRGB) {
                            const thres = chromaKey.threshold;
                            for (let i = 0; i < data.length; i += 4) {
                                const r = data[i], g = data[i + 1], b = data[i + 2];
                                if (Math.abs(r - targetRGB.r) < thres && Math.abs(g - targetRGB.g) < thres && Math.abs(b - targetRGB.b) < thres) {
                                    data[i + 3] = 0; // Transparent
                                }
                            }
                        }
                    }

                    if (channelMixer !== 'normal' || chromaKey.enabled) ctx.putImageData(frameData, 0, 0);

                    if (showHistogram) {
                        ctx.save();
                        ctx.fillStyle = 'rgba(0,0,0,0.5)';
                        ctx.fillRect(10, 10, 276, 110);
                        ctx.lineWidth = 1;
                        ctx.globalCompositeOperation = 'screen';

                        const maxH = 100;
                        const drawHist = (hist: number[], color: string) => {
                            ctx.strokeStyle = color;
                            ctx.beginPath();
                            const maxVal = Math.max(...hist) || 1; // Prevent divide by zero
                            for (let i = 0; i < 256; i++) {

                                const h = (hist[i] / maxVal) * maxH;
                                ctx.moveTo(20 + i, 110);
                                ctx.lineTo(20 + i, 110 - h);
                            }
                            ctx.stroke();
                        }
                        drawHist(histR, 'red');
                        drawHist(histG, 'green');
                        drawHist(histB, 'blue');
                        ctx.restore();
                    }
                }

                // Optimized Pixelate (Canvas Scaling)
                if (pixelate > 1) {
                    const w = canvas.width; const h = canvas.height;
                    // Hack: Draw offscreen/rescale
                    ctx.imageSmoothingEnabled = false;
                    const scaledW = Math.ceil(w / pixelate);
                    const scaledH = Math.ceil(h / pixelate);
                    ctx.drawImage(canvas, 0, 0, w, h, 0, 0, scaledW, scaledH);
                    ctx.drawImage(canvas, 0, 0, scaledW, scaledH, 0, 0, w, h);
                    ctx.imageSmoothingEnabled = true;
                }

                // 8. Overlays & Post-FX

                // Film Grain
                if (filmGrain > 0) {
                    // ... (Existing Grain)
                }

                // Vignette
                if (activeEffect === 'vignette' || vignetteIntensity > 0) {
                    // ... (Existing Vignette)
                }

                // Fusion: Light Rays (Radial Blur)
                if (fusionRays > 0) {
                    const centerX = canvas.width / 2;
                    const centerY = videoSize.height / 2; // Approximate center of video content
                    const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(canvas.width, canvas.height));
                    grad.addColorStop(0, `rgba(255, 255, 220, ${fusionRays / 200})`); // Soft center light
                    grad.addColorStop(0.3, `rgba(255, 255, 255, ${fusionRays / 400})`);
                    grad.addColorStop(1, 'transparent');

                    ctx.save();
                    ctx.globalCompositeOperation = 'screen';
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.restore();
                }

                // --- AUDIO VISUALIZER ---
                if (showAudioViz && analyserRef.current) {
                    const bufferLength = analyserRef.current.frequencyBinCount;
                    const dataArray = new Uint8Array(bufferLength);
                    analyserRef.current.getByteFrequencyData(dataArray);

                    ctx.save();
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                    // Draw bar at bottom
                    const barWidth = (canvas.width / bufferLength) * 2.5;
                    let barX = 0;

                    for (let i = 0; i < bufferLength; i++) {
                        const barHeight = (dataArray[i] / 255) * (canvas.height / 3);
                        ctx.fillStyle = `hsl(${i * 2}, 100%, 50%)`;
                        ctx.fillRect(barX, canvas.height - barHeight, barWidth, barHeight);
                        barX += barWidth + 1;
                    }
                    ctx.restore();
                }

                // --- PARTICLES (Rain/Snow) ---
                if (particlesRef.current.length > 0) {
                    ctx.save();
                    particlesRef.current.forEach(p => {
                        p.y += p.speed;
                        p.x += Math.sin(p.oscillation || 0);
                        p.oscillation = (p.oscillation || 0) + 0.05;

                        if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }

                        ctx.beginPath();
                        if (activeEffect === 'snow') {
                            ctx.fillStyle = 'white';
                            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                        } else if (activeEffect === 'rain') {
                            ctx.strokeStyle = 'rgba(174, 194, 224, 0.8)';
                            ctx.lineWidth = 1;
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p.x - 1, p.y + p.size * 3);
                            ctx.stroke();
                        } else { // particles
                            ctx.fillStyle = `rgba(255, 215, 0, ${Math.random() * 0.5 + 0.5})`;
                            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                        }
                        if (activeEffect !== 'rain') ctx.fill();
                    });
                    ctx.restore();
                }
                // --- Super Pack: Comic Halftone (Dot Pattern) ---
                if (halftone) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'source-over';
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';

                    // Draw a grid of dots
                    const dotSize = 4;
                    const spacing = 6;
                    for (let y = 0; y < canvas.height; y += spacing) {
                        for (let x = 0; x < canvas.width; x += spacing) {
                            // Simple pattern offset
                            if ((y / spacing) % 2 === 0) {
                                ctx.beginPath();
                                ctx.arc(x, y, 1.5, 0, Math.PI * 2);
                                ctx.fill();
                            } else {
                                ctx.beginPath();
                                ctx.arc(x + spacing / 2, y, 1.5, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }
                    }

                    // Add a color overlay for comic feel
                    ctx.globalCompositeOperation = 'multiply';
                    ctx.fillStyle = 'rgba(255, 230, 200, 0.2)'; // Warm paper tint
                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                    ctx.restore();
                }

                // --- KALEIDOSCOPE ---
                if (kaleidoscope) {
                    ctx.save();
                    // 1. Mirror Horizontal (Left half mirrors to Right)
                    // Actually, let's do a 4-way mirror from the Top-Left quadrant?
                    // Or Center?
                    // Let's do a simple "Mirror everything to create symmetry"

                    // We need to grab the screen state before we mess with it
                    // but drawImage(canvas) works.

                    // LEFT -> RIGHT
                    ctx.globalCompositeOperation = 'source-over';

                    // Top-Left Quadrant to Top-Right
                    // We want to slice the left half and draw it on the right, flipped.
                    const w2 = canvas.width / 2;
                    const h2 = canvas.height / 2;

                    // Draw Left Half onto Right Half (Flipped)
                    ctx.save();
                    ctx.translate(canvas.width, 0);
                    ctx.scale(-1, 1);
                    ctx.drawImage(canvas, 0, 0, w2, canvas.height, 0, 0, w2, canvas.height); // Copy L to R
                    ctx.restore();

                    // Now we have a horizontally symmetric image.
                    // Now Mirror Top to Bottom
                    ctx.save();
                    ctx.translate(0, canvas.height);
                    ctx.scale(1, -1);
                    ctx.drawImage(canvas, 0, 0, canvas.width, h2, 0, 0, canvas.width, h2); // Copy Top to Bottom
                    ctx.restore();

                    ctx.restore();
                }


                // --- Mega Expansion: Creative Lab ---
                // 1. Glitch RGB
                if (glitchIntensity > 0 && Math.random() < (glitchIntensity / 100)) {
                    const h = canvas.height;
                    const w = canvas.width;
                    const y = Math.random() * h;
                    const sliceH = Math.random() * 50 + 10;
                    const offset = (Math.random() - 0.5) * glitchIntensity * 2;

                    try {
                        const slice = ctx.getImageData(0, y, w, sliceH);
                        ctx.putImageData(slice, offset, y);
                    } catch (e) { } // Ignore cross-origin issues if any

                    // RGB Split
                    ctx.fillStyle = `rgba(255,0,0,0.3)`;
                    ctx.fillRect(0, y, w, 2);
                }

                // 2. Noise / Grain
                if (noiseGrain > 0) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'overlay';
                    // Ideally pre-render noise, but dynamic is fine
                    const x = Math.random() * canvas.width;
                    const y = Math.random() * canvas.height;
                    // Just simple flashing static
                    ctx.fillStyle = `rgba(255,255,255, ${noiseGrain / 200})`;
                    for (let i = 0; i < noiseGrain * 5; i++) {
                        const nx = Math.random() * canvas.width;
                        const ny = Math.random() * canvas.height;
                        ctx.fillRect(nx, ny, 2, 2);
                    }
                    ctx.restore();
                }

                // --- Mega Expansion: Cinematic Overlays ---
                if (letterbox !== 'none') {
                    ctx.fillStyle = 'black';
                    if (letterbox === '2.35') {
                        const barH = canvas.height * 0.13;
                        ctx.fillRect(0, 0, canvas.width, barH);
                        ctx.fillRect(0, canvas.height - barH, canvas.width, barH);
                    } else if (letterbox === '4:3') {
                        const barW = canvas.width * 0.125; // approx
                        ctx.fillRect(0, 0, barW, canvas.height);
                        ctx.fillRect(canvas.width - barW, 0, barW, canvas.height);
                    } else if (letterbox === '1:1') {
                        const barW = (canvas.width - canvas.height) / 2;
                        if (barW > 0) {
                            ctx.fillRect(0, 0, barW, canvas.height);
                            ctx.fillRect(canvas.width - barW, 0, barW, canvas.height);
                        }
                    }
                }

                if (vcrOverlay) {
                    ctx.save();
                    ctx.shadowColor = 'black';
                    ctx.shadowBlur = 4;
                    ctx.font = "40px monospace";
                    ctx.fillStyle = "white";
                    ctx.fillText("PLAY ►", 50, 50);
                    ctx.fillText("SP", 50, 100);

                    // Date
                    const d = new Date();
                    ctx.textAlign = "right";
                    ctx.fillText(d.toLocaleTimeString(), canvas.width - 50, canvas.height - 50);

                    // Battery
                    ctx.strokeRect(canvas.width - 150, 50, 100, 40);
                    ctx.fillRect(canvas.width - 150, 50, 60, 40);
                    ctx.restore();
                }

                // --- Stickers ---
                if (stickersRef.current.length > 0) {
                    stickers.forEach((s, idx) => {
                        if (stickersRef.current[idx]) {
                            ctx.save();
                            const sImg = stickersRef.current[idx];
                            const sW = sImg.width * s.scale;
                            const sH = sImg.height * s.scale;
                            ctx.drawImage(sImg, s.x, s.y, sW, sH);
                            ctx.restore();
                        }
                    });
                }


                if (frameBorder !== 'none') {
                    ctx.lineWidth = 20;
                    if (frameBorder === 'simple') {
                        ctx.strokeStyle = 'white';
                        ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
                    } else if (frameBorder === 'film') {
                        // Draw sprocket holes?
                        ctx.fillStyle = 'black';
                        ctx.fillRect(0, 0, 40, canvas.height);
                        ctx.fillRect(canvas.width - 40, 0, 40, canvas.height);
                        ctx.fillStyle = 'white';
                        for (let i = 0; i < canvas.height; i += 60) {
                            ctx.fillRect(10, i + 15, 20, 30);
                            ctx.fillRect(canvas.width - 30, i + 15, 20, 30);
                        }
                    }
                }
                // Cinema Guides
                if (cinemaGuide === '2.35') {
                    const barH = canvas.height * 0.12;
                    ctx.fillStyle = 'black';
                    ctx.fillRect(0, 0, canvas.width, barH);
                    ctx.fillRect(0, canvas.height - barH, canvas.width, barH);
                } else if (cinemaGuide === 'grid') { // ... Rules of thirds ...
                    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(canvas.width / 3, 0); ctx.lineTo(canvas.width / 3, canvas.height);
                    ctx.moveTo(canvas.width * 2 / 3, 0); ctx.lineTo(canvas.width * 2 / 3, canvas.height);
                    ctx.moveTo(0, canvas.height / 3); ctx.lineTo(canvas.width, canvas.height / 3);
                    ctx.moveTo(0, canvas.height * 2 / 3); ctx.lineTo(canvas.width, canvas.height * 2 / 3);
                    ctx.stroke();
                }

                // Timecode
                if (showTimecode && uploadedVideoRef.current) {
                    const tc = formatTimecode(uploadedVideoRef.current.currentTime);
                    ctx.font = "bold 24px monospace";
                    ctx.fillStyle = "white";
                    ctx.strokeStyle = "black";
                    ctx.lineWidth = 3;
                    ctx.strokeText(tc, 50, canvas.height - 50);
                    ctx.fillText(tc, 50, canvas.height - 50);
                    if ((Date.now() / 500) % 2 > 1) {
                        ctx.fillStyle = "red";
                    }
                }

                // Text Overlay + Animations
                if (textOverlay.enabled) {
                    ctx.save();
                    ctx.font = `${textAnim === 'pulse' ? 60 + Math.sin(Date.now() / 200) * 10 : 60}px ${textOverlay.font || 'Inter'}`;
                    ctx.fillStyle = textOverlay.color;
                    ctx.textAlign = 'center';

                    // Shadow
                    if (textOverlay.shadow) {
                        ctx.shadowColor = 'rgba(0,0,0,0.8)';
                        ctx.shadowBlur = 10;
                        ctx.shadowOffsetX = 4;
                        ctx.shadowOffsetY = 4;
                    }

                    const tx = textOverlay.x;
                    let ty = textOverlay.y;

                    // Animations
                    const time = Date.now() / 1000;
                    if (textAnim === 'slide') ty += Math.sin(time) * 20;

                    // Background Box
                    if (textOverlay.bg) {
                        const metrics = ctx.measureText(textOverlay.text);
                        const bgH = 80;
                        const bgW = metrics.width + 40;
                        ctx.fillStyle = 'rgba(0,0,0,0.6)';
                        if (ctx.roundRect) ctx.roundRect(tx - bgW / 2, ty - 50, bgW, bgH, 10);
                        else ctx.fillRect(tx - bgW / 2, ty - 50, bgW, bgH);
                        ctx.fill();
                        ctx.fillStyle = textOverlay.color; // Reset for text
                    }

                    // Typewriter
                    let txtToDraw = textOverlay.text;
                    if (textAnim === 'typewriter') {
                        const l = Math.floor((Date.now() / 100) % (textOverlay.text.length + 10));
                        txtToDraw = textOverlay.text.substring(0, l);
                    }

                    ctx.fillText(txtToDraw, tx, ty);
                    ctx.restore();
                }

                if (canvas && ctx) {
                    // --- OLD FILM (Scratches & Dust) ---
                    if (oldFilm) {
                        ctx.save();
                        ctx.globalCompositeOperation = 'source-over'; // 'screen' might be too faint on bright vids
                        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.7 + 0.3})`; // More opacity
                        ctx.lineWidth = 2; // Thicker lines
                        // Scratches
                        if (Math.random() > 0.7) { // More frequent
                            const x = Math.random() * canvas.width;
                            ctx.beginPath();
                            ctx.moveTo(x, 0);
                            ctx.lineTo(x + (Math.random() - 0.5) * 10, canvas.height);
                            ctx.stroke();
                        }
                        // Dust
                        if (Math.random() > 0.8) {
                            ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2})`; // More visible dust
                            const dx = Math.random() * canvas.width;
                            const dy = Math.random() * canvas.height;
                            ctx.beginPath(); ctx.arc(dx, dy, Math.random() * 3 + 1, 0, Math.PI * 2); ctx.fill();
                        }
                        // Flicker
                        ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.1})`;
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                        ctx.restore();
                    }

                    // --- MIRROR MODE (Simple Split) ---
                    if (mirrorMode) {
                        // Copy left half to right half flipped
                        ctx.save();
                        const halfW = canvas.width / 2;
                        // Draw left half over right half, flipped
                        ctx.translate(canvas.width, 0);
                        ctx.scale(-1, 1);
                        ctx.drawImage(canvas,
                            0, 0, halfW, canvas.height,
                            0, 0, halfW, canvas.height
                        );
                        ctx.restore();
                    }
                }
                animationFrameId = requestAnimationFrame(render);
            }
        }
        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, [
        videoSource, uploadedVideoSrc, activeEffect, activeSocialFilter, autoMove, panX, panY, manualZoom,
        textOverlay, aspectRatio, resolution, videoSize, transform, chromaKey, filmGrain, vignetteIntensity,
        cinemaGuide, kenBurns, colorGrade, blurAmount, showTimecode, showAudioViz, pixelate, invert,
        crtScanlines, chromaticAberration, whiteBalance, posterizeTime, replicate, channelMixer, crop,
        ghostTrails, slitScan, cinematicLook, textAnim, colorBoost, colorOffset, showHistogram, fusionGlow,
        fusionRays, fusionMist, oldFilm, mirrorMode, audioReactive, underwater, halftone, kaleidoscope,
        glitchIntensity, noiseGrain, emboss, edgeWeave, posterizeLevels, mosaic, rgbSplit, vintageFade,
        sepia, grayscale, invertLuma, technicolor, polaroid, hueRotate, colorTemp, colorTint
    ]);

    // Helpers
    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : null;
    };

    const togglePlayback = () => {
        if (uploadedVideoRef.current) {
            if (uploadedVideoRef.current.paused) {
                uploadedVideoRef.current.play();
                if (externalAudioRef.current) externalAudioRef.current.play();
                setIsPlaying(true);
            } else {
                uploadedVideoRef.current.pause();
                if (externalAudioRef.current) externalAudioRef.current.pause();
                setIsPlaying(false);
            }
        }
    };



    const emojiToImage = (emoji: string) => {
        const canvas = document.createElement('canvas');
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.font = '80px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(emoji, 50, 60);
            return canvas.toDataURL();
        }
        return '';
    };

    const handleExternalAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setExternalAudioSrc(URL.createObjectURL(file));
        }
    };

    return (
        <div className="min-h-screen bg-[#09090b] flex flex-col font-sans selection:bg-purple-500/30">
            <Header />

            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 flex overflow-hidden">

                    {/* LEFT: TOOLS SIDEBAR */}
                    <div className="w-80 bg-[#0c0c0e]/95 backdrop-blur-3xl border-r border-white/5 flex flex-col z-20 shadow-2xl">
                        <div className="p-5 border-b border-white/5">
                            <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight">
                                <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg shadow-lg shadow-purple-900/20">
                                    <Clapperboard className="w-5 h-5 text-white" />
                                </div>
                                MotionCraft <span className="text-[10px] bg-gradient-to-r from-amber-200 to-yellow-500 text-black font-bold px-1.5 py-0.5 rounded ml-1">ULTRA</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-2 font-medium ml-1">Pro Editor & VFX Studio</p>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="grid grid-cols-6 p-2 gap-1 border-b border-white/5 bg-black/20">
                            {[
                                { id: 'pro', icon: Gauge, label: 'Pro' },
                                { id: 'color', icon: Palette, label: 'Color' },
                                { id: 'audio', icon: Mic2, label: 'Audio' },
                                { id: 'cinema', icon: Film, label: 'Cinema' },
                                { id: 'edit', icon: Scissors, label: 'Edit' },
                                { id: 'social', icon: Smartphone, label: 'Social' },
                                { id: 'fx', icon: Sparkles, label: 'FX' },
                            ].map(tab => (
                                <button key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex flex-col items-center justify-center py-2.5 rounded-lg transition-all duration-200 ${activeTab === tab.id ? 'bg-white/10 text-white shadow-inner' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
                                >
                                    <tab.icon className="w-3.5 h-3.5 mb-1" />
                                    <span className="text-[7px] font-bold uppercase tracking-wider">{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        <div className="flex-1 overflow-y-auto p-5 space-y-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">

                            {/* SOCIAL MEDIA PACK */}
                            {activeTab === 'social' && (
                                <div className="space-y-6 animate-in fade-in">
                                    {/* 1. Background Studio */}
                                    <div className="space-y-3 pb-3 border-b border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><ImageIcon className="w-3 h-3 text-emerald-400" /> Background Studio</h3>
                                        <div className="bg-white/5 p-2 rounded-lg space-y-2">
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="outline" className="flex-1 h-7 text-[10px]" onClick={() => backgroundInputRef.current?.click()}><Upload className="w-3 h-3 mr-1" /> Upload BG</Button>
                                                {backgroundImage && <Button size="sm" variant="destructive" className="h-7 text-[10px]" onClick={() => { setBackgroundImage(null); backgroundImageRef.current = null; }}><Trash2 className="w-3 h-3" /></Button>}
                                            </div>
                                            <p className="text-[9px] text-slate-500">Use with "Scale &lt; 100%" or Chroma Key to reveal.</p>
                                        </div>
                                    </div>

                                    {/* 2. Sticker Studio */}
                                    <div className="space-y-3 pb-3 border-b border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><ScanFace className="w-3 h-3 text-purple-400" /> Sticker Pop</h3>
                                        <div className="bg-white/5 p-2 rounded-lg space-y-2">
                                            <div className="grid grid-cols-5 gap-1 mb-2">
                                                {['🔥', '😂', '😍', '👍', '🎉', '🔴', '⭐', '⚡', '💡', '💬'].map(emoji => (
                                                    <button key={emoji} className="bg-white/5 hover:bg-white/20 rounded text-lg h-8 flex items-center justify-center transition-colors"
                                                        onClick={() => {
                                                            const url = emojiToImage(emoji);
                                                            if (url) {
                                                                const id = Date.now();
                                                                setStickers(prev => [...prev, { id, src: url, x: 100, y: 100, scale: 0.5 }]);
                                                                const img = new Image();
                                                                img.src = url;
                                                                stickersRef.current.push(img);
                                                            }
                                                        }}
                                                    >
                                                        {emoji}
                                                    </button>
                                                ))}
                                            </div>
                                            <Button size="sm" variant="outline" className="w-full h-7 text-[10px]" onClick={() => stickerInputRef.current?.click()}><Plus className="w-3 h-3 mr-1" /> Upload Custom</Button>
                                            {stickers.length > 0 && <Button size="sm" variant="destructive" className="w-full h-7 text-[10px]" onClick={() => { setStickers([]); stickersRef.current = []; }}>Clear All Stickers</Button>}
                                        </div>
                                    </div>

                                    {/* 3. Creative Filters */}
                                    <div className="space-y-3 pb-3 border-b border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-400" /> Creative Filters (20+)</h3>
                                        <div className="grid grid-cols-3 gap-1">
                                            {['none', 'thermal', 'xray', 'neon', 'cartoon', 'nightVision', 'vhs2', 'drunk', 'gameboy', 'blueprint', 'cybergrid'].map(f => (
                                                <Button key={f} size="sm" variant={activeSocialFilter === f ? 'default' : 'secondary'} className="h-6 text-[9px] capitalize" onClick={() => setActiveSocialFilter(f)}>{f}</Button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* 4. Auto-Moves */}
                                    <div className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Move3d className="w-3 h-3 text-blue-400" /> Auto-Moves</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button size="sm" variant={autoMove === 'none' ? 'default' : 'secondary'} className="h-7 text-[10px]" onClick={() => setAutoMove('none')}>Static</Button>
                                            <Button size="sm" variant={autoMove === 'crashZoom' ? 'default' : 'secondary'} className="h-7 text-[10px]" onClick={() => setAutoMove('crashZoom')}>Crash Zoom</Button>
                                            <Button size="sm" variant={autoMove === 'heartbeat' ? 'default' : 'secondary'} className="h-7 text-[10px]" onClick={() => setAutoMove('heartbeat')}>Heartbeat</Button>
                                            <Button size="sm" variant={autoMove === 'drift' ? 'default' : 'secondary'} className="h-7 text-[10px]" onClick={() => setAutoMove('drift')}>Slow Drift</Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* AUDIO (Fairlight) */}
                            {activeTab === 'audio' && (
                                <div className="space-y-6 animate-in fade-in">
                                    {/* Audio Source Management */}
                                    <div className="space-y-3 pb-3 border-b border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Music className="w-3 h-3 text-emerald-400" /> Audio Sources</h3>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between bg-white/5 p-2 rounded-lg">
                                                <span className="text-[10px] text-slate-300">Original Video Audio</span>
                                                <Button size="sm" variant={isMuted ? 'destructive' : 'secondary'} className="h-6 text-[10px]" onClick={() => setIsMuted(!isMuted)}>
                                                    {isMuted ? <VolumeX className="w-3 h-3 mr-1" /> : <Volume2 className="w-3 h-3 mr-1" />}
                                                    {isMuted ? 'Muted' : 'Active'}
                                                </Button>
                                            </div>
                                            <div className="px-2 pb-2">
                                                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                                                    <span>Original Volume</span>
                                                    <span>{volume}%</span>
                                                </div>
                                                <Slider
                                                    min={0}
                                                    max={100}
                                                    step={1}
                                                    value={[volume]}
                                                    onValueChange={(v) => setVolume(v[0])}
                                                />
                                            </div>


                                            <div className="bg-white/5 p-2 rounded-lg space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[10px] text-slate-300">External Audio Track</span>
                                                    {externalAudioSrc && (
                                                        <Button size="sm" variant="ghost" className="h-6 text-[10px] text-red-400 hover:text-red-300" onClick={() => { setExternalAudioSrc(null); if (externalAudioRef.current) { externalAudioRef.current.pause(); externalAudioRef.current.currentTime = 0; } }}>
                                                            <Trash2 className="w-3 h-3" />
                                                        </Button>
                                                    )}
                                                </div>
                                                {!externalAudioSrc ? (
                                                    <Button size="sm" variant="outline" className="w-full h-7 text-[10px] border-dashed border-white/20 hover:bg-white/5" onClick={() => externalAudioInputRef.current?.click()}>
                                                        <Plus className="w-3 h-3 mr-2" /> Add Audio File
                                                    </Button>
                                                ) : (
                                                    <div className="flex items-center gap-2 text-[10px] text-emerald-400 bg-emerald-900/20 px-2 py-1 rounded">
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        <span>Audio Track Added</span>
                                                    </div>
                                                )}
                                                {externalAudioSrc && (
                                                    <div className="pt-2 border-t border-white/5 mt-2">
                                                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                                                            <span>Background Volume</span>
                                                            <span>{externalVolume}%</span>
                                                        </div>
                                                        <Slider
                                                            min={0}
                                                            max={100}
                                                            step={1}
                                                            value={[externalVolume]}
                                                            onValueChange={(v) => setExternalVolume(v[0])}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><AudioWaveform className="w-3 h-3 text-emerald-400" /> Fairlight EQ</h3>

                                    <div className="space-y-4 bg-white/5 p-3 rounded-lg border border-white/5">
                                        {['Low', 'Mid', 'High'].map(band => (
                                            <div key={band} className="space-y-1">
                                                <div className="flex justify-between text-[10px] text-slate-500"><span>{band} Gain</span><span>{(audioEQ as any)[band.toLowerCase()]}dB</span></div>
                                                <Slider min={-12} max={12} step={1} value={[(audioEQ as any)[band.toLowerCase()]]} onValueChange={v => setAudioEQ(p => ({ ...p, [band.toLowerCase()]: v[0] }))} />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Hexagon className="w-3 h-3" /> Stereo Field</h3>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Stereo Width</span><span>{stereoWidth}</span></div>
                                            <Slider min={-1} max={1} step={0.1} value={[stereoWidth]} onValueChange={v => setStereoWidth(v[0])} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* PRO TOOLS */}
                            {activeTab === 'pro' && (
                                <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
                                    {/* MEDIA SOURCE (Restored) */}
                                    <div className="space-y-3 pb-3 border-b border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Video className="w-3 h-3 text-blue-400" /> Media Source</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={videoSource === 'file' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => fileInputRef.current?.click()}><Upload className="w-3 h-3 mr-2" /> Upload</Button>
                                            <Button variant={videoSource === 'webcam' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setVideoSource(videoSource === 'webcam' ? 'none' : 'webcam')}><Camera className="w-3 h-3 mr-2" /> Camera</Button>

                                            {/* New Download Video Button */}
                                            <Button
                                                variant={isRecording ? "destructive" : "default"}
                                                size="sm"
                                                className={`text-[10px] col-span-2 ${isRecording ? 'animate-pulse' : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 border-green-500/30 shadow-lg shadow-green-900/20'}`}
                                                onClick={isRecording ? handleStopExport : handleStartExport}
                                            >
                                                {isRecording ? <StopCircle className="w-3 h-3 mr-2" /> : <Download className="w-3 h-3 mr-2" />}
                                                {isRecording ? 'Stop & Save Video' : 'Download Video'}
                                            </Button>

                                            <Button variant="outline" size="sm" className="text-[10px] col-span-2 text-red-300 hover:bg-red-900/20 border-red-900/30" onClick={() => setVideoSource('none')}><StopCircle className="w-3 h-3 mr-2" /> Reset / Clear</Button>
                                        </div>
                                    </div>

                                    <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Pipette className="w-3 h-3" /> Essentials</h3>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Button variant={showTimecode ? 'default' : 'outline'} size="sm" className="text-[10px]" onClick={() => setShowTimecode(!showTimecode)}><Clock className="w-3 h-3 mr-1" /> Timecode</Button>
                                        <Button variant={showAudioViz ? 'default' : 'outline'} size="sm" className="text-[10px]" onClick={() => setShowAudioViz(!showAudioViz)}><Music4 className="w-3 h-3 mr-1" /> Audio Viz</Button>
                                        <Button variant="outline" size="sm" className="text-[10px] col-span-2 hover:bg-white/10" onClick={handleSnapshot}><ImageIcon className="w-3 h-3 mr-1" /> Take Snapshot</Button>
                                    </div>
                                    <div className="space-y-4 pt-3 border-t border-white/5">
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Blur Background</span><span>{blurAmount}px</span></div>
                                            <Slider min={0} max={20} value={[blurAmount]} onValueChange={v => setBlurAmount(v[0])} />
                                        </div>
                                    </div>
                                    {/* Text Studio */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Type className="w-3 h-3" /> Text Studio</h3>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant={textOverlay.enabled ? 'default' : 'secondary'} className="h-6 text-[10px]" onClick={() => setTextOverlay(p => ({ ...p, enabled: !p.enabled }))}>
                                                {textOverlay.enabled ? 'SHOWN' : 'HIDDEN'}
                                            </Button>
                                            <input className="bg-transparent border border-white/10 rounded px-2 text-[10px] text-white w-20" placeholder="Text..." value={textOverlay.text} onChange={e => setTextOverlay(p => ({ ...p, text: e.target.value }))} />
                                            {/* Font Selector */}
                                            <select className="bg-black/50 border border-white/10 text-[10px] text-white rounded px-1" value={textOverlay.font || 'Inter'} onChange={e => setTextOverlay(p => ({ ...p, font: e.target.value }))}>
                                                <option value="Inter">Sans</option>
                                                <option value="serif">Serif</option>
                                                <option value="monospace">Mono</option>
                                                <option value="cursive">Script</option>
                                            </select>
                                        </div>
                                        <div className="flex gap-2 pt-1">
                                            <Button size="sm" variant={textOverlay.bg ? 'default' : 'outline'} className="h-5 text-[9px] px-2" onClick={() => setTextOverlay(p => ({ ...p, bg: !p.bg }))}>BG Box</Button>
                                            <Button size="sm" variant={textOverlay.shadow ? 'default' : 'outline'} className="h-5 text-[9px] px-2" onClick={() => setTextOverlay(p => ({ ...p, shadow: !p.shadow }))}>Shadow</Button>
                                            <input type="color" className="w-5 h-5 rounded overflow-hidden p-0 border-0" value={textOverlay.color} onChange={e => setTextOverlay(p => ({ ...p, color: e.target.value }))} />
                                        </div>
                                        {textOverlay.enabled && (
                                            <div className="grid grid-cols-3 gap-1">
                                                {['none', 'pulse', 'slide', 'typewriter'].map(a => (
                                                    <button key={a} onClick={() => setTextAnim(a)} className={`text-[9px] px-1 py-1 rounded border capitalize ${textAnim === a ? 'bg-indigo-600 border-indigo-500' : 'bg-white/5 border-white/10 text-slate-400'}`}>{a}</button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Crop (Premiere) */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Crop className="w-3 h-3" /> Crop (Premiere)</h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1"><span className="text-[9px] text-slate-500">Top {crop.top}%</span><Slider max={50} value={[crop.top]} onValueChange={v => setCrop(p => ({ ...p, top: v[0] }))} /></div>
                                            <div className="space-y-1"><span className="text-[9px] text-slate-500">Bottom {crop.bottom}%</span><Slider max={50} value={[crop.bottom]} onValueChange={v => setCrop(p => ({ ...p, bottom: v[0] }))} /></div>
                                            <div className="space-y-1"><span className="text-[9px] text-slate-500">Left {crop.left}%</span><Slider max={50} value={[crop.left]} onValueChange={v => setCrop(p => ({ ...p, left: v[0] }))} /></div>
                                            <div className="space-y-1"><span className="text-[9px] text-slate-500">Right {crop.right}%</span><Slider max={50} value={[crop.right]} onValueChange={v => setCrop(p => ({ ...p, right: v[0] }))} /></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* FX (EXTENDED) */}
                            {activeTab === 'fx' && (
                                <div className="space-y-6 animate-in fade-in">
                                    {/* DaVinci Fusion */}
                                    <div className="space-y-3">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Component className="w-3 h-3 text-purple-400" /> Fusion FX</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-slate-300">Glow (Bloom)</span>
                                                <Slider className="w-32" max={20} value={[fusionGlow]} onValueChange={v => setFusionGlow(v[0])} />
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-slate-300">Light Rays</span>
                                                <Slider className="w-32" max={100} value={[fusionRays]} onValueChange={v => setFusionRays(v[0])} />
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-slate-300">Dream Mist</span>
                                                <Slider className="w-32" max={20} value={[fusionMist]} onValueChange={v => setFusionMist(v[0])} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* World Class FX */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Ghost className="w-3 h-3 text-cyan-400" /> Motion Magic</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={slitScan ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setSlitScan(!slitScan)}>Time Warp</Button>
                                            <Button variant={ghostTrails ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setGhostTrails(!ghostTrails)}>Ghost Trails</Button>
                                        </div>
                                    </div>

                                    {/* Standard FX */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><CloudRain className="w-3 h-3" /> Atmosphere</h3>
                                        <div className="grid grid-cols-3 gap-1">
                                            {['none', 'rain', 'snow', 'particles'].map(e => (
                                                <button key={e} onClick={() => setActiveEffect(e)} className={`text-[9px] py-1 rounded border capitalize ${activeEffect === e ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}>{e}</button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Super Pack (New) */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Zap className="w-3 h-3 text-amber-400" /> Ultra Motion Pack</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={audioReactive ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-500/30" onClick={() => setAudioReactive(!audioReactive)}><Speaker className="w-3 h-3 mr-2" /> Audio Reactive Pulse</Button>
                                            <Button variant={underwater ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setUnderwater(!underwater)}><Droplets className="w-3 h-3 mr-2" /> Underwater</Button>
                                            <Button variant={halftone ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setHalftone(!halftone)}><Grid className="w-3 h-3 mr-2" /> Halftone</Button>
                                            <Button variant={kaleidoscope ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2" onClick={() => setKaleidoscope(!kaleidoscope)}><Hexagon className="w-3 h-3 mr-2" /> Kaleidoscope</Button>
                                        </div>
                                    </div>

                                    {/* Mega Expansion: Creative Lab */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Beaker className="w-3 h-3 text-lime-400" /> Creative Lab</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Glitch Intensity</span><span>{glitchIntensity}%</span></div>
                                            <Slider min={0} max={100} value={[glitchIntensity]} onValueChange={v => setGlitchIntensity(v[0])} className="[&>.range]:bg-lime-500" />

                                            <div className="flex justify-between text-[10px] text-slate-500 pt-1"><span>Noise / Grain</span><span>{noiseGrain}%</span></div>
                                            <Slider min={0} max={100} value={[noiseGrain]} onValueChange={v => setNoiseGrain(v[0])} />

                                            <div className="grid grid-cols-2 gap-2 pt-2">
                                                <Button variant={emboss ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setEmboss(!emboss)}>Emboss</Button>
                                                <Button variant={invertLuma ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setInvertLuma(!invertLuma)}>Solarize</Button>
                                                <Button variant={rgbSplit > 0 ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setRgbSplit(rgbSplit > 0 ? 0 : 5)}>RGB Split</Button>
                                                <Button variant={edgeWeave ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setEdgeWeave(!edgeWeave)}>Edge Warp</Button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Retro FX */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Tv className="w-3 h-3 text-yellow-500" /> Retro Lab</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="col-span-2 flex items-center justify-between text-[10px] text-slate-500"><span>Pixelate</span><span className="text-white">{pixelate}px</span></div>
                                            <Slider className="col-span-2" min={1} max={50} value={[pixelate]} onValueChange={v => setPixelate(v[0])} />
                                            <Button variant={crtScanlines ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setCrtScanlines(!crtScanlines)}>CRT Scan</Button>
                                            <Button variant={invert ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setInvert(!invert)}>Invert</Button>
                                            <div className="col-span-2 space-y-1">
                                                <div className="flex justify-between text-[10px] text-slate-500"><span>Chromatic Aberration</span></div>
                                                <Slider min={0} max={20} value={[chromaticAberration]} onValueChange={v => setChromaticAberration(v[0])} />
                                            </div>
                                            <Button variant={oldFilm ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2" onClick={() => setOldFilm(!oldFilm)}>Old Film Projector</Button>
                                        </div>
                                    </div>

                                    {/* Super Pack (New) */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Zap className="w-3 h-3 text-amber-400" /> Ultra Motion Pack</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={audioReactive ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-500/30" onClick={() => setAudioReactive(!audioReactive)}><Speaker className="w-3 h-3 mr-2" /> Audio Reactive Pulse</Button>
                                            <Button variant={underwater ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setUnderwater(!underwater)}><Droplets className="w-3 h-3 mr-2" /> Underwater</Button>
                                            <Button variant={halftone ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setHalftone(!halftone)}><Grid className="w-3 h-3 mr-2" /> Halftone</Button>
                                            <Button variant={kaleidoscope ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2" onClick={() => setKaleidoscope(!kaleidoscope)}><Hexagon className="w-3 h-3 mr-2" /> Kaleidoscope</Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* COLOR BOARD */}
                            {activeTab === 'color' && (
                                <div className="space-y-6 animate-in fade-in">
                                    {/* DaVinci Grading */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><BarChart3 className="w-3 h-3 text-orange-400" /> Resolve Grading</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={showHistogram ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setShowHistogram(!showHistogram)}>Live Scopes</Button>
                                        </div>

                                        <div className="space-y-1 pt-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Color Boost (Vibrance)</span><span>{colorBoost}</span></div>
                                            <Slider min={0} max={100} value={[colorBoost]} onValueChange={v => setColorBoost(v[0])} />
                                        </div>

                                        <div className="space-y-1 pt-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Global Offset (Red)</span></div>
                                            <Slider min={-50} max={50} value={[colorOffset.r]} onValueChange={v => setColorOffset(p => ({ ...p, r: v[0] }))} className="bg-red-900/20" />
                                        </div>
                                    </div>

                                    {/* Cinematic Looks (Presets) */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Film className="w-3 h-3 text-rose-400" /> Cinematic Presets</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant={cinematicLook === 'tealOrange' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => applyCinematicLook('tealOrange')}>Teal & Orange</Button>
                                            <Button variant={cinematicLook === 'matrix' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => applyCinematicLook('matrix')}>The Matrix</Button>
                                            <Button variant={cinematicLook === 'noir' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => applyCinematicLook('noir')}>Classic Noir</Button>
                                            <Button variant={cinematicLook === 'vintage' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => applyCinematicLook('vintage')}>Vintage 70s</Button>
                                            {/* Mega Expansion Presets */}
                                            <Button variant={technicolor ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setTechnicolor(!technicolor)}>Technicolor</Button>
                                            <Button variant={polaroid ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setPolaroid(!polaroid)}>Polaroid</Button>
                                            <Button variant={cinematicLook === 'none' ? 'outline' : 'ghost'} size="sm" className="text-[10px] col-span-2" onClick={() => { applyCinematicLook('none'); setTechnicolor(false); setPolaroid(false); }}>Reset All</Button>
                                        </div>
                                    </div>

                                    {/* Mega Expansion: Pro Color Studio */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Palette className="w-3 h-3 text-orange-400" /> Pro Color Studio</h3>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Hue Shift</span><span>{hueRotate}°</span></div>
                                            <Slider min={0} max={360} value={[hueRotate]} onValueChange={v => setHueRotate(v[0])} className="[&>.range]:bg-gradient-to-r [&>.range]:from-red-500 [&>.range]:via-green-500 [&>.range]:to-blue-500" />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pt-2">
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-[9px] text-slate-500"><span>Temp</span><span>{colorTemp}</span></div>
                                                <Slider min={-100} max={100} value={[colorTemp]} onValueChange={v => setColorTemp(v[0])} className={colorTemp > 0 ? "[&>.range]:bg-orange-500" : "[&>.range]:bg-blue-500"} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-[9px] text-slate-500"><span>Tint</span><span>{colorTint}</span></div>
                                                <Slider min={-100} max={100} value={[colorTint]} onValueChange={v => setColorTint(v[0])} className={colorTint > 0 ? "[&>.range]:bg-purple-500" : "[&>.range]:bg-green-500"} />
                                            </div>
                                        </div>

                                        <div className="space-y-2 pt-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Vintage Fade (Lift Blacks)</span><span>{vintageFade}%</span></div>
                                            <Slider min={0} max={50} value={[vintageFade]} onValueChange={v => setVintageFade(v[0])} />
                                        </div>

                                        <div className="space-y-2 pt-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Sepia Tone</span><span>{(sepia * 100).toFixed(0)}%</span></div>
                                            <Slider min={0} max={1} step={0.05} value={[sepia]} onValueChange={v => setSepia(v[0])} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* CINEMA TOOLS */}
                            {activeTab === 'cinema' && (
                                <div className="space-y-6 animate-in fade-in">
                                    <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Aperture className="w-3 h-3" /> Lens & Geometry</h3>

                                    <div className="space-y-4">
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Lens Distortion</span><span>{(lensDistortion * 100).toFixed(0)}%</span></div>
                                            <Slider min={0} max={1} step={0.01} value={[lensDistortion]} onValueChange={v => setLensDistortion(v[0])} />
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 pt-2">
                                            <Button variant={kaleidoscope ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setKaleidoscope(!kaleidoscope)}>Kaleidoscope</Button>
                                            <div className="col-span-2 space-y-2 pt-2 border-t border-white/5">
                                                <span className="text-[10px] text-slate-500 block">Cinema Guides</span>
                                                <div className="flex gap-1">
                                                    <button onClick={() => setCinemaGuide('none')} className={`flex-1 py-1 rounded text-[9px] border ${cinemaGuide === 'none' ? 'bg-white text-black' : 'bg-transparent border-white/20 text-slate-400'}`}>Off</button>
                                                    <button onClick={() => setCinemaGuide('2.35')} className={`flex-1 py-1 rounded text-[9px] border ${cinemaGuide === '2.35' ? 'bg-white text-black' : 'bg-transparent border-white/20 text-slate-400'}`}>Guide</button>
                                                    <button onClick={() => setCinemaGuide('grid')} className={`flex-1 py-1 rounded text-[9px] border ${cinemaGuide === 'grid' ? 'bg-white text-black' : 'bg-transparent border-white/20 text-slate-400'}`}>Grid</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mega Expansion: Cinematic Overlays */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Layout className="w-3 h-3 text-emerald-400" /> Cinematic Overlays</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Letterbox Ratio</span></div>
                                            <div className="flex gap-1">
                                                {['none', '2.35', '4:3', '1:1'].map(r => (
                                                    <button key={r} onClick={() => setLetterbox(r)} className={`flex-1 py-1 rounded text-[9px] border ${letterbox === r ? 'bg-emerald-900/40 border-emerald-500/50 text-white' : 'bg-transparent border-white/20 text-slate-400'}`}>{r}</button>
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 pt-2">
                                                <Button variant={vcrOverlay ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setVcrOverlay(!vcrOverlay)}>VCR OSD</Button>
                                                <Button variant={frameBorder === 'film' ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setFrameBorder(frameBorder === 'film' ? 'none' : 'film')}>Film Strips</Button>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Update Ken Burns Button */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Maximize className="w-3 h-3" /> Motion & Lens</h3>
                                        <div className=" bg-white/5 p-3 rounded-lg flex items-center justify-between">
                                            <span className="text-[10px] text-slate-300">Ken Burns (Auto Zoom)</span>
                                            <Button size="sm" variant={kenBurns ? 'default' : 'ghost'} className={`h-6 text-[10px] ${kenBurns ? 'text-green-200' : 'text-slate-400'}`} onClick={() => setKenBurns(!kenBurns)}>{kenBurns ? 'ON' : 'OFF'}</Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* EDIT TOOLS */}
                            {activeTab === 'edit' && (
                                <div className="space-y-6 animate-in fade-in">
                                    <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Settings2 className="w-3 h-3" /> Basic Adjustments</h3>
                                    <div className="flex gap-2 w-full">
                                        {/* ... Existing Camera Button ... */}
                                        <button className="flex-1 bg-white/5 border border-white/10 hover:bg-white/10 text-white py-2 rounded-lg text-xs font-medium transition-all" onClick={() => fileInputRef.current?.click()}>
                                            <Upload className="w-3 h-3 mx-auto mb-1" />
                                            <span className="opacity-70">Upload</span>
                                        </button>
                                        <button className="flex-1 bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600/30 text-indigo-300 py-2 rounded-lg text-xs font-medium transition-all" onClick={() => setVideoSource(videoSource === 'webcam' ? 'none' : 'webcam')}>
                                            <Camera className="w-3 h-3 mx-auto mb-1" />
                                            <span className="opacity-70">{videoSource === 'webcam' ? 'Close Cam' : 'Live Cam'}</span>
                                        </button>

                                        {/* Video Export Button (Prominent) */}
                                        {(uploadedVideoSrc || videoSource === 'webcam') && (
                                            <button
                                                className={`flex-1 border py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:scale-105 active:scale-95 ${isRecording ? 'bg-red-600 border-red-500 text-white animate-pulse shadow-red-500/50' : 'bg-gradient-to-r from-emerald-500 to-teal-500 border-emerald-400 text-white shadow-emerald-500/30'}`}
                                                onClick={isRecording ? handleStopExport : handleStartExport}
                                            >
                                                {isRecording ? <Square className="w-3 h-3 mx-auto mb-1" /> : <Download className="w-3 h-3 mx-auto mb-1" />}
                                                <span className="opacity-90">{isRecording ? 'STOP REC' : 'EXPORT VIDEO'}</span>
                                            </button>
                                        )}
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Playback Speed</span><span>{playbackSpeed}x</span></div>
                                            <div className="flex gap-1">
                                                {[0.5, 1, 2, 4].map(s => (
                                                    <Button key={s} variant={playbackSpeed === s ? 'default' : 'secondary'} size="sm" className="flex-1 text-[10px] h-6" onClick={() => setPlaybackSpeed(s)}>{s}x</Button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-2 border-t border-white/5 space-y-2">
                                            <span className="text-[10px] text-slate-500">Transform</span>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Button variant="secondary" size="sm" className="text-[10px]" onClick={() => setTransform(p => ({ ...p, rotate: p.rotate + 90 }))}><RotateCw className="w-3 h-3 mr-1" /> Rotate</Button>
                                                <Button variant={transform.flipH ? 'default' : 'secondary'} size="sm" className="text-[10px]" onClick={() => setTransform(p => ({ ...p, flipH: !p.flipH }))}><FlipHorizontal className="w-3 h-3 mr-1" /> Flip H</Button>
                                                <Button variant={mirrorMode ? 'default' : 'secondary'} size="sm" className="text-[10px] col-span-2 bg-purple-900/30 text-purple-200 border-purple-500/30" onClick={() => setMirrorMode(!mirrorMode)}><Divide className="w-3 h-3 mr-1" /> Mirror Mode</Button>
                                            </div>
                                            <div className="space-y-1 pt-1">
                                                <div className="flex justify-between text-[10px] text-slate-500"><span>Scale</span><span>{Math.round(transform.scale * 100)}%</span></div>
                                                <Slider min={0.5} max={2} step={0.1} value={[transform.scale]} onValueChange={v => setTransform(p => ({ ...p, scale: v[0] }))} />
                                            </div>
                                            <div className="space-y-1 pt-1">
                                                <div className="flex justify-between text-[10px] text-slate-500"><span>Pan X / Y</span><span>{panX.toFixed(0)}, {panY.toFixed(0)}</span></div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <Slider min={-500} max={500} value={[panX]} onValueChange={v => setPanX(v[0])} />
                                                    <Slider min={-500} max={500} value={[panY]} onValueChange={v => setPanY(v[0])} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-2 border-t border-white/5 space-y-1">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Volume</span><span>{volume}%</span></div>
                                            <Slider min={0} max={100} value={[volume]} onValueChange={v => setVolume(v[0])} />
                                        </div>
                                    </div>

                                    {/* Premiere Pro: Posterize / Replicate */}
                                    <div className="space-y-3 pt-3 border-t border-white/5">
                                        <h3 className="text-xs font-bold text-slate-400 flex items-center gap-2"><Layers className="w-3 h-3" /> Premiere Effects</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Posterize Time (FPS)</span><span>{posterizeTime > 0 ? posterizeTime : 'Smooth'}</span></div>
                                            <div className="flex gap-1">
                                                <Button size="sm" variant={posterizeTime === 0 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setPosterizeTime(0)}>Smooth</Button>
                                                <Button size="sm" variant={posterizeTime === 12 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setPosterizeTime(12)}>12fps</Button>
                                                <Button size="sm" variant={posterizeTime === 5 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setPosterizeTime(5)}>StopMo</Button>
                                            </div>
                                        </div>
                                        <div className="space-y-2 pt-2">
                                            <div className="flex justify-between text-[10px] text-slate-500"><span>Replicate Grid</span></div>
                                            <div className="flex gap-1">
                                                <Button size="sm" variant={replicate === 1 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setReplicate(1)}>1x1</Button>
                                                <Button size="sm" variant={replicate === 2 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setReplicate(2)}>2x2</Button>
                                                <Button size="sm" variant={replicate === 3 ? 'default' : 'secondary'} className="h-6 flex-1 text-[9px]" onClick={() => setReplicate(3)}>3x3</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* CENTER: PREVIEW CANVAS */}
                    <div className="flex-1 bg-black/95 relative flex items-center justify-center p-10 overflow-hidden">
                        {/* ... */}
                        <div className="relative z-10 shadow-2xl shadow-black/80 ring-1 ring-white/10 rounded-xl overflow-hidden bg-black transition-all duration-500" style={{ aspectRatio: aspectRatio.replace(':', '/'), maxHeight: '85vh', maxWidth: '85vw' }}>
                            {/* Empty State */}
                            {videoSource === 'none' && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] z-50 animate-in fade-in duration-500">
                                    <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center mb-6 animate-pulse"><Video className="w-10 h-10 text-purple-500" /></div>
                                    <h2 className="text-2xl font-bold text-white mb-2">Start Creating</h2>
                                    <p className="text-slate-400 text-sm mb-8 text-center max-w-md">Connect camera or upload clip to begin.</p>
                                    <div className="flex gap-4">
                                        <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8" onClick={() => setVideoSource('webcam')}><Camera className="w-4 h-4 mr-2" /> Live Camera</Button>
                                        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 transition-all hover:scale-105" onClick={() => fileInputRef.current?.click()}><Upload className="w-4 h-4 mr-2" /> Upload Video</Button>
                                    </div>
                                </div>
                            )}
                            {videoSource === 'webcam' && <Webcam ref={webcamRef} audio={false} width={1280} height={720} screenshotFormat="image/jpeg" videoConstraints={{ width: 1280, height: 720, facingMode: "user" }} className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none" />}
                            {videoSource === 'file' && uploadedVideoSrc && <video ref={uploadedVideoRef} src={uploadedVideoSrc} muted={isMuted} className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none" playsInline loop autoPlay onTimeUpdate={(e) => { handleVideoTimeUpdate(e); if (externalAudioRef.current && Math.abs(externalAudioRef.current.currentTime - e.currentTarget.currentTime) > 0.3) externalAudioRef.current.currentTime = e.currentTarget.currentTime; }} onLoadedMetadata={handleVideoMetadata} crossOrigin="anonymous" />}
                            {externalAudioSrc && <audio ref={externalAudioRef} src={externalAudioSrc} />}
                            <canvas ref={canvasRef} width={videoSize.width} height={videoSize.height} className="w-full h-full object-contain" />
                        </div>
                        {/* Floating Controls */}
                        {videoSource !== 'none' && (
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl z-50">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="sm" className="h-8 rounded-full text-slate-300 hover:text-white px-3 text-xs gap-2"><Ratio className="w-3 h-3" /> {aspectRatio}</Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="bg-black/90 border-white/10 text-white p-2">
                                        <DropdownMenuItem className="focus:bg-purple-600 hover:bg-purple-600 focus:text-white hover:text-white cursor-pointer rounded-sm" onClick={() => setAspectRatio('16:9')}>16:9 Landscape</DropdownMenuItem>
                                        <DropdownMenuItem className="focus:bg-purple-600 hover:bg-purple-600 focus:text-white hover:text-white cursor-pointer rounded-sm" onClick={() => setAspectRatio('9:16')}>9:16 Portrait</DropdownMenuItem>
                                        <DropdownMenuItem className="focus:bg-purple-600 hover:bg-purple-600 focus:text-white hover:text-white cursor-pointer rounded-sm" onClick={() => setAspectRatio('1:1')}>1:1 Square</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <div className="w-px h-4 bg-white/20"></div>
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-white hover:bg-white/10" onClick={() => setVideoSource('none')}><StopCircle className="w-4 h-4 text-red-400" /></Button>
                            </div>
                        )}
                    </div>
                </div>

                {/* TIMELINE */}
                {/* ... previous timeline ... */}
                <div className="h-48 bg-[#0c0c0e] border-t border-white/5 flex flex-col z-30">
                    <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-black/20">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-2">Timeline</div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-mono text-slate-400">{formatTime(currentTime)} / {formatTime(duration)}</span>
                            <Button size="icon" variant="ghost" className="h-6 w-6 text-slate-400 hover:text-white" onClick={togglePlayback}>{isPlaying ? <StopCircle className="w-3 h-3" /> : <Play className="w-3 h-3" />}</Button>
                        </div>
                    </div>
                    <div ref={timelineRef} className="flex-1 p-4 relative overflow-hidden group cursor-pointer" onClick={handleTimelineClick}>
                        <div className="absolute top-0 bottom-0 w-0.5 bg-purple-500 z-50 shadow-[0_0_10px_rgba(168,85,247,0.5)] pointer-events-none transition-all duration-75" style={{ left: `${(currentTime / (duration || 30)) * 100}%` }}></div>
                        <div className="space-y-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="h-12 bg-purple-900/30 border border-purple-500/30 rounded-lg flex items-center relative overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-20">{Array.from({ length: 20 }).map((_, i) => <div key={i} className="w-16 h-8 bg-purple-500/50 rounded-sm"></div>)}</div>
                                <span className="ml-4 text-[10px] text-purple-300 font-mono z-10">{videoSource === 'file' ? uploadedFileName : 'Live Camera Feed'}</span>
                            </div>
                            <div className="h-8 bg-blue-900/20 border border-blue-500/20 rounded-lg flex items-center"><Music className="w-3 h-3 text-blue-500 ml-4 mr-2" /><span className="text-[10px] text-blue-300">Background Audio</span></div>
                        </div>
                    </div>
                </div>

                <input type="file" accept="video/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                <input type="file" ref={externalAudioInputRef} className="hidden" accept="audio/*" onChange={handleExternalAudioUpload} />
                <input type="file" ref={backgroundInputRef} className="hidden" accept="image/*" onChange={handleBackgroundUpload} />
                <input type="file" ref={stickerInputRef} className="hidden" accept="image/*" onChange={handleStickerUpload} />
            </div>
        </div>
    );
};

export default MotionCraftPage;
