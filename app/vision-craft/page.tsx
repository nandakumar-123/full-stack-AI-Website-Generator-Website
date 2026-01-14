"use client";
import React, { useState, useRef } from 'react';
import { motion } from "framer-motion";
import Header from '@/app/_components/Header';
import { EditorSidebar, EditorTool } from './_components/EditorSidebar';
import { EditorCanvas, type ImageFilters } from './_components/EditorCanvas';
import { ToolPanel } from './_components/ToolPanel';
import { Button } from '@/components/ui/button';
import { Download, Upload, Save, Share2, ChevronDown, Play, Film, Wand2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from 'sonner';
import { type Crop } from 'react-image-crop';

const VisionCraftPage = () => {
    const [activeTool, setActiveTool] = useState<EditorTool>('filters');
    const [image, setImage] = useState<string | null>(null); // Base64 of original

    // Core Edit State
    const [filters, setFilters] = useState<ImageFilters>({
        brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0,
        blur: 0, hue: 0, invert: 0, opacity: 100,
        vignette: 0, noise: 0,
        shadowOpacity: 0, shadowOffsetX: 0, shadowOffsetY: 0, shadowBlur: 0, shadowColor: '#000000',
        scale: 100, rotateFine: 0, skewX: 0, skewY: 0, perspective: 0,
        borderRadius: 0, borderWidth: 0, borderColor: '#ffffff',
        svgContent: undefined,

        // HSL (24)
        hueRed: 0, satRed: 0, lumRed: 0,
        hueOrange: 0, satOrange: 0, lumOrange: 0,
        hueYellow: 0, satYellow: 0, lumYellow: 0,
        hueGreen: 0, satGreen: 0, lumGreen: 0,
        hueCyan: 0, satCyan: 0, lumCyan: 0,
        hueBlue: 0, satBlue: 0, lumBlue: 0,
        huePurple: 0, satPurple: 0, lumPurple: 0,
        hueMagenta: 0, satMagenta: 0, lumMagenta: 0,

        // Split Tone (5)
        highlightHue: 0, highlightSat: 0,
        shadowHue: 0, shadowSat: 0,
        balance: 0,

        // Channel Mixer (9) - Identity Matrix
        channelRedRed: 100, channelRedGreen: 0, channelRedBlue: 0,
        channelGreenRed: 0, channelGreenGreen: 100, channelGreenBlue: 0,
        channelBlueRed: 0, channelBlueGreen: 0, channelBlueBlue: 100,

        // Color Balance (9)
        cbShadowsRed: 0, cbShadowsGreen: 0, cbShadowsBlue: 0,
        cbMidtonesRed: 0, cbMidtonesGreen: 0, cbMidtonesBlue: 0,
        cbHighlightsRed: 0, cbHighlightsGreen: 0, cbHighlightsBlue: 0,

        // Tone Level (5)
        inputShadow: 0, inputHighlight: 255,
        outputShadow: 0, outputHighlight: 255,
        gamma: 1,

        // Presence (5)
        vibrance: 0, clarity: 0, dehaze: 0, sharpen: 0, structure: 0,

        // WB (2)
        temperature: 0, tint: 0,

        // Lens FX (10)
        distortion: 0, chromaticRed: 0, chromaticBlue: 0, fringe: 0,
        pixelate: 0, posterize: 0, solarize: 0, threshold: 0,
        noiseSize: 0, noiseRoughness: 0,

        // Vignette Pro (3)
        vignetteRoundness: 0, vignetteFeather: 0, vignetteMidpoint: 0,

        // Curves (4)
        rgbGamma: 1, redGamma: 1, greenGamma: 1, blueGamma: 1,
        // 11. Selective Color (CMYK)
        scRedCyan: 0, scRedMagenta: 0, scRedYellow: 0, scRedBlack: 0,
        scYellowCyan: 0, scYellowMagenta: 0, scYellowYellow: 0, scYellowBlack: 0,
        scGreenCyan: 0, scGreenMagenta: 0, scGreenYellow: 0, scGreenBlack: 0,
        scCyanCyan: 0, scCyanMagenta: 0, scCyanYellow: 0, scCyanBlack: 0,
        scBlueCyan: 0, scBlueMagenta: 0, scBlueYellow: 0, scBlueBlack: 0,
        scMagentaCyan: 0, scMagentaMagenta: 0, scMagentaYellow: 0, scMagentaBlack: 0,
        scWhiteCyan: 0, scWhiteMagenta: 0, scWhiteYellow: 0, scWhiteBlack: 0,
        scNeutralCyan: 0, scNeutralMagenta: 0, scNeutralYellow: 0, scNeutralBlack: 0,
        scBlackCyan: 0, scBlackMagenta: 0, scBlackYellow: 0, scBlackBlack: 0,

        // 12. Calibration
        calShadowTint: 0,
        calRedHue: 0, calRedSat: 0,
        calGreenHue: 0, calGreenSat: 0,
        calBlueHue: 0, calBlueSat: 0,

        // 13. HDR
        hdrStrength: 0, hdrRadius: 0, hdrDetail: 0, hdrHighlight: 0, hdrShadow: 0,

        // 18. Background Studio
        bgRatio: 0, bgType: 'none', bgColor: '#ffffff', bgBlurAmount: 20, bgPadding: 0,

        // 14. Advanced Curves
        curveMasterShadow: 0, curveMasterDark: 0, curveMasterLight: 0, curveMasterHighlight: 0,
        curveRedShadow: 0, curveRedDark: 0, curveRedLight: 0, curveRedHighlight: 0,
        curveGreenShadow: 0, curveGreenDark: 0, curveGreenLight: 0, curveGreenHighlight: 0,
        curveBlueShadow: 0, curveBlueDark: 0, curveBlueLight: 0, curveBlueHighlight: 0,

        // 15. Signal
        denoiseLuma: 0, denoiseColor: 0, sharpenRadius: 0, sharpenMask: 0, sharpenDetail: 0, sharpenAmount: 0,

        // 16. Split Tone Plus
        stpHighlightHue: 0, stpHighlightSat: 0,
        stpWhiteHue: 0, stpWhiteSat: 0,
        stpMidHue: 0, stpMidSat: 0,
        stpShadowHue: 0, stpShadowSat: 0,
        stpBlackHue: 0, stpBlackSat: 0,

        // 17. Special FX
        fxRipple: 0, fxSwirl: 0, fxPixelateX: 0, fxPixelateY: 0,
        fxPosterizeLevels: 0, fxSolarizeThreshold: 0, fxMosaicScale: 0,
        fxEdgeStrength: 0, fxNeon: 0, fxEmboss: 0, fxOilPaint: 0,
        fxMirror: 0, fxGlitchAmount: 0, fxGlitchSeed: 0,
        fxHalftone: 0, fxDots: 0, fxScanlines: 0, fxVignetteColor: '#000000', fxVignetteInvert: 0,

        // 18. Perspective & Expand
        perspTiltX: 0, perspTiltY: 0,
        perspPanX: 0, perspPanY: 0,
        expandTop: 0, expandBottom: 0,
        expandLeft: 0, expandRight: 0,
        expandFillType: 'transparent',

        // 19. Selective Editing
        selRadialX: 50, selRadialY: 50,
        selRadialRadiusX: 50, selRadialRadiusY: 50,
        selRadialFeather: 0,
        selAdjustBrightness: 0, selAdjustContrast: 0, selAdjustSaturation: 0,

        // 20. Healing
        healingBlur: 0, healingMask: '',

        // 21. Face
        faceTiltX: 0, faceTiltY: 0,
        faceSmile: 0, faceSlim: 0,

        // 22. Styles
        vintageScratches: 0, vintageLightLeak: 0,
        dramaStrength: 0,
        noirLevel: 0,

        // 23. Unique Crop Features
        shapeMask: 'none',
        cropGuide: 'none',

        // 24. Unique Effects
        duotoneEnabled: false,
        duotoneHighlight: '#ff00ff', // Neon Purple default
        duotoneShadow: '#0000ff',    // Deep Blue default
        borderStyle: 'none',
        mirrorType: 'none',

        // 25. Advanced CV Features
        backgroundImage: null,
        backgroundBlur: 0,
        backgroundOpacity: 100,
        bgRemovalMethod: 'none',
        bgRemovalThreshold: 50,
        bgRemovalColor: '#00ff00',
        removeBackground: false,
        zoomLevel: 100,
        animationType: 'none',
        animationSpeed: 50,
        animationOverlay: 'none',

        // 26. Background Extended Defaults
        // bgColor: '#000000', // Removed duplicate (exists at line 100)
        bgGradientType: 'none',
        bgGradientColor1: '#ff00ff',
        bgGradientColor2: '#00ffff',
        bgGradientAngle: 45,
        bgPattern: 'none',
        bgPatternOpacity: 20,
        bgScale: 100,
        bgScaleX: 100,
        bgScaleY: 100,
        bgRotate: 0,
        bgPosX: 0,
        bgPosY: 0,
        bgBrightness: 100,
        bgContrast: 100,
        bgSaturate: 100,
        bgHue: 0,
        bgGrayscale: 0,
        bgSepia: 0,
        bgInvert: 0,
        bgBlendMode: 'normal',
        bgVignette: 0,
        bgNoise: 0,
        bgFlipH: false,
        bgFlipV: false,
        bgRepeat: 'no-repeat',
        bgPatternColor: '#ffffff',
        bgPatternSize: 20,
        bgOverlayColor: '#000000',
        bgOverlayOpacity: 0,

        // 28. Advanced BG Effects
        bgPixelate: 0,
        bgDuotoneEnabled: false,
        bgDuotoneHighlight: '#ff00ff',
        bgDuotoneShadow: '#00ffff',

        // 29. Smart Vision
        relightX: 50, relightY: 50, relightColor: '#ffffff', relightIntensity: 0,
        styleTransfer: 'none',

        // 30. Smart Vision AI Features (Client Side)
        portraitBlur: 0,
        portraitColorPop: false,
        faceSpotlight: 0,
        showEmotions: false,
        triggerSmartCrop: 0,

        // 30. Magic Studio
        isCinematic: false,
        isHealing: false,
        healingBrushSize: 15,
        healingPaths: [], // Stores SVG path strings for eraser mask
        healingDarkness: 0,
        healingMode: 'clone',
        healingModeType: 'clone',
        healingColor: '#000000',
    });
    const [transform, setTransform] = useState({ rotate: 0, flipH: false, flipV: false, scale: 1 });

    // Crop State
    const [isCropping, setIsCropping] = useState(false);
    const [crop, setCrop] = useState<Crop>();
    const [aspectRatio, setAspectRatio] = useState<number | undefined>(undefined);
    const [isCircular, setIsCircular] = useState(false);
    const [recordingTime, setRecordingTime] = useState<number | null>(null);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const imgElementRef = useRef<HTMLImageElement | null>(null); // Ref to the loaded image element inside Canvas component

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setImage(event.target.result as string);
                    handleReset();
                    toast.success("Image uploaded!");
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleReset = () => {
        setFilters({
            brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0,
            blur: 0, hue: 0, invert: 0, opacity: 100,
            vignette: 0, noise: 0,
            shadowBlur: 0, shadowOpacity: 0, shadowOffsetX: 0, shadowOffsetY: 0, shadowColor: '#000000',
            borderRadius: 0, borderWidth: 0, borderColor: '#ffffff',
            skewX: 0, skewY: 0, perspective: 0, scale: 100, rotateFine: 0,
            isCinematic: false,
            isHealing: false,
            healingBrushSize: 15,
            healingPaths: [],
            healingDarkness: 0,
            healingMode: 'clone',
            healingModeType: 'clone',
            healingColor: '#000000',

            // Background Studio (InstaFit)
            bgRatio: 0, bgType: 'none', bgColor: '#ffffff', bgBlurAmount: 20, bgPadding: 0,

            // Smart Vision AI Features
            portraitBlur: 0,
            portraitColorPop: false,
            faceSpotlight: 0,
            showEmotions: false,
            triggerSmartCrop: 0,

            // HSL (24)
            hueRed: 0, satRed: 0, lumRed: 0,
            hueOrange: 0, satOrange: 0, lumOrange: 0,
            hueYellow: 0, satYellow: 0, lumYellow: 0,
            hueGreen: 0, satGreen: 0, lumGreen: 0,
            hueCyan: 0, satCyan: 0, lumCyan: 0,
            hueBlue: 0, satBlue: 0, lumBlue: 0,
            huePurple: 0, satPurple: 0, lumPurple: 0,
            hueMagenta: 0, satMagenta: 0, lumMagenta: 0,

            // Split Tone (5)
            highlightHue: 0, highlightSat: 0,
            shadowHue: 0, shadowSat: 0,
            balance: 0,

            // Channel Mixer (9) - Identity Matrix
            channelRedRed: 100, channelRedGreen: 0, channelRedBlue: 0,
            channelGreenRed: 0, channelGreenGreen: 100, channelGreenBlue: 0,
            channelBlueRed: 0, channelBlueGreen: 0, channelBlueBlue: 100,

            // Color Balance (9)
            cbShadowsRed: 0, cbShadowsGreen: 0, cbShadowsBlue: 0,
            cbMidtonesRed: 0, cbMidtonesGreen: 0, cbMidtonesBlue: 0,
            cbHighlightsRed: 0, cbHighlightsGreen: 0, cbHighlightsBlue: 0,

            // Tone Level (5)
            inputShadow: 0, inputHighlight: 255,
            outputShadow: 0, outputHighlight: 255,
            gamma: 1,

            // Presence (5)
            vibrance: 0, clarity: 0, dehaze: 0, sharpen: 0, structure: 0,

            // WB (2)
            temperature: 0, tint: 0,

            // Lens FX (10)
            distortion: 0, chromaticRed: 0, chromaticBlue: 0, fringe: 0,
            pixelate: 0, posterize: 0, solarize: 0, threshold: 0,
            noiseSize: 0, noiseRoughness: 0,

            // Vignette Pro (3)
            vignetteRoundness: 0, vignetteFeather: 0, vignetteMidpoint: 0,

            // Curves (4)
            rgbGamma: 1, redGamma: 1, greenGamma: 1, blueGamma: 1,

            // 11. Selective Color (CMYK)
            scRedCyan: 0, scRedMagenta: 0, scRedYellow: 0, scRedBlack: 0,
            scYellowCyan: 0, scYellowMagenta: 0, scYellowYellow: 0, scYellowBlack: 0,
            scGreenCyan: 0, scGreenMagenta: 0, scGreenYellow: 0, scGreenBlack: 0,
            scCyanCyan: 0, scCyanMagenta: 0, scCyanYellow: 0, scCyanBlack: 0,
            scBlueCyan: 0, scBlueMagenta: 0, scBlueYellow: 0, scBlueBlack: 0,
            scMagentaCyan: 0, scMagentaMagenta: 0, scMagentaYellow: 0, scMagentaBlack: 0,
            scWhiteCyan: 0, scWhiteMagenta: 0, scWhiteYellow: 0, scWhiteBlack: 0,
            scNeutralCyan: 0, scNeutralMagenta: 0, scNeutralYellow: 0, scNeutralBlack: 0,
            scBlackCyan: 0, scBlackMagenta: 0, scBlackYellow: 0, scBlackBlack: 0,

            // 12. Calibration
            calShadowTint: 0,
            calRedHue: 0, calRedSat: 0,
            calGreenHue: 0, calGreenSat: 0,
            calBlueHue: 0, calBlueSat: 0,

            // 13. HDR
            hdrStrength: 0, hdrRadius: 0, hdrDetail: 0, hdrHighlight: 0, hdrShadow: 0,

            // 14. Advanced Curves
            curveMasterShadow: 0, curveMasterDark: 0, curveMasterLight: 0, curveMasterHighlight: 0,
            curveRedShadow: 0, curveRedDark: 0, curveRedLight: 0, curveRedHighlight: 0,
            curveGreenShadow: 0, curveGreenDark: 0, curveGreenLight: 0, curveGreenHighlight: 0,
            curveBlueShadow: 0, curveBlueDark: 0, curveBlueLight: 0, curveBlueHighlight: 0,

            // 15. Signal
            denoiseLuma: 0, denoiseColor: 0, sharpenRadius: 0, sharpenMask: 0, sharpenDetail: 0, sharpenAmount: 0,

            // 16. Split Tone Plus
            stpHighlightHue: 0, stpHighlightSat: 0,
            stpWhiteHue: 0, stpWhiteSat: 0,
            stpMidHue: 0, stpMidSat: 0,
            stpShadowHue: 0, stpShadowSat: 0,
            stpBlackHue: 0, stpBlackSat: 0,

            // 17. Special FX
            fxRipple: 0, fxSwirl: 0, fxPixelateX: 0, fxPixelateY: 0,
            fxPosterizeLevels: 0, fxSolarizeThreshold: 0, fxMosaicScale: 0,
            fxEdgeStrength: 0, fxNeon: 0, fxEmboss: 0, fxOilPaint: 0,
            fxMirror: 0, fxGlitchAmount: 0, fxGlitchSeed: 0,
            fxHalftone: 0, fxDots: 0, fxScanlines: 0, fxVignetteColor: '#000000', fxVignetteInvert: 0,

            // 18. Perspective & Expand
            perspTiltX: 0, perspTiltY: 0,
            perspPanX: 0, perspPanY: 0,
            expandTop: 0, expandBottom: 0,
            expandLeft: 0, expandRight: 0,
            expandFillType: 'transparent',

            // 19. Selective Editing
            selRadialX: 50, selRadialY: 50,
            selRadialRadiusX: 50, selRadialRadiusY: 50,
            selRadialFeather: 0,
            selAdjustBrightness: 0, selAdjustContrast: 0, selAdjustSaturation: 0,

            // 20. Healing
            healingBlur: 0, healingMask: '',

            // 21. Face
            faceTiltX: 0, faceTiltY: 0,
            faceSmile: 0, faceSlim: 0,

            // 22. Styles
            vintageScratches: 0, vintageLightLeak: 0,
            dramaStrength: 0,
            noirLevel: 0,

            // 23. Unique Crop Features
            shapeMask: 'none',
            cropGuide: 'none',

            // 24. Unique Effects
            duotoneEnabled: false,
            duotoneHighlight: '#ff00ff',
            duotoneShadow: '#0000ff',
            borderStyle: 'none',
            mirrorType: 'none',
            svgContent: undefined,

            // 25. Advanced CV Features
            backgroundImage: null,
            backgroundBlur: 0,
            backgroundOpacity: 100,
            bgRemovalMethod: 'none',
            bgRemovalThreshold: 50,
            bgRemovalColor: '#00ff00',
            removeBackground: false,
            zoomLevel: 100,
            animationType: 'none',
            animationSpeed: 50,
            animationOverlay: 'none',

            // 26. Extended Defaults
            // bgColor: '#000000', // Removed duplicate
            bgGradientType: 'none',
            bgGradientColor1: '#ff00ff',
            bgGradientColor2: '#00ffff',
            bgGradientAngle: 45,
            bgPattern: 'none',
            bgPatternOpacity: 20,
            bgScale: 100,
            bgScaleX: 100,
            bgScaleY: 100,
            bgRotate: 0,
            bgPosX: 0,
            bgPosY: 0,
            bgBrightness: 100,
            bgContrast: 100,
            bgSaturate: 100,
            bgHue: 0,
            bgGrayscale: 0,
            bgSepia: 0,
            bgInvert: 0,
            bgBlendMode: 'normal',
            bgVignette: 0,
            bgNoise: 0,
            bgFlipH: false,
            bgFlipV: false,
            bgRepeat: 'no-repeat',
            bgPatternColor: '#ffffff',
            bgPatternSize: 20,
            bgOverlayColor: '#000000',
            bgOverlayOpacity: 0,

            // 28. Advanced BG Effects
            bgPixelate: 0,
            bgDuotoneEnabled: false,
            bgDuotoneHighlight: '#ff00ff',
            bgDuotoneShadow: '#00ffff',

            // 29. Smart Vision
            relightX: 50, relightY: 50, relightColor: '#ffffff', relightIntensity: 0,
            styleTransfer: 'none',
        });
        setTransform({ rotate: 0, flipH: false, flipV: false, scale: 1 });
        setIsCropping(false);
        setCrop(undefined);
        setAspectRatio(undefined);
        setIsCircular(false);
    };

    const handleCropConfirm = async () => {
        if (!image || !crop || !imgElementRef.current) {
            setIsCropping(false);
            return;
        }

        const img = imgElementRef.current;

        // Ensure crop has dimensions
        if (!crop.width || !crop.height) {
            setIsCropping(false);
            return;
        }

        const scaleX = img.naturalWidth / img.width;
        const scaleY = img.naturalHeight / img.height;

        let cropX = crop.x;
        let cropY = crop.y;
        let cropW = crop.width;
        let cropH = crop.height;

        if (crop.unit === '%') {
            cropX = (crop.x * img.width) / 100;
            cropY = (crop.y * img.height) / 100;
            cropW = (crop.width * img.width) / 100;
            cropH = (crop.height * img.height) / 100;
        }

        const canvas = document.createElement('canvas');
        canvas.width = cropW * scaleX;
        canvas.height = cropH * scaleY;
        const ctx = canvas.getContext('2d');

        if (!ctx) return;

        // If circular, start path
        if (isCircular) {
            ctx.beginPath();
            ctx.ellipse(
                canvas.width / 2,
                canvas.height / 2,
                canvas.width / 2,
                canvas.height / 2,
                0,
                0,
                2 * Math.PI
            );
            ctx.clip();
        }

        ctx.drawImage(
            img,
            cropX * scaleX,
            cropY * scaleY,
            cropW * scaleX,
            cropH * scaleY,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const croppedBase64 = canvas.toDataURL('image/png');
        setImage(croppedBase64);
        setIsCropping(false);
        setCrop(undefined);
        toast.success("Image cropped and saved!");
    };

    const handleSmartEnhance = () => {
        setFilters(prev => ({
            ...prev,
            // Magic Fix Preset
            brightness: 105,
            contrast: 110,
            saturate: 120,
            clarity: 25,
            sharpen: 20,
            vibrance: 15,
            highlightHue: 0, highlightSat: 0, // Reset these just in case
            shadowHue: 0, shadowSat: 0,
        }));
        toast.success("✨ Magic Enhance Applied!");
    };

    const handleDownloadGif = async () => {
        const element = document.getElementById('vision-craft-canvas');
        if (!element) {
            toast.error("Editor canvas not found.");
            return;
        }

        toast.info("Generating GIF... This takes a moment.");

        try {
            const { toCanvas } = await import('html-to-image');
            const GIF = (await import('gif.js')).default;

            const duration = 4000; // 4 seconds loop
            const fps = 10; // 10 FPS for GIF is usually enough and faster to render
            const totalFrames = (duration / 1000) * fps;

            const initialCanvas = await toCanvas(element, { pixelRatio: 1 });
            const width = initialCanvas.width;
            const height = initialCanvas.height;

            const gif = new GIF({
                workers: 2,
                quality: 10,
                width: width,
                height: height,
                workerScript: '/gif.worker.js',
            });

            const ctx = document.createElement('canvas').getContext('2d');
            if (!ctx) return;

            // Capture frames
            for (let i = 0; i < totalFrames; i++) {
                const timeInMs = (i / fps) * 1000;
                setRecordingTime(timeInMs);

                // Wait for render
                await new Promise(r => requestAnimationFrame(r));
                await new Promise(r => setTimeout(r, 50)); // Small buffer

                const frameCanvas = await toCanvas(element, { pixelRatio: 1 });
                gif.addFrame(frameCanvas, { delay: 1000 / fps, copy: true });
            }

            gif.on('finished', (blob: Blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `vision-craft-motion-${Date.now()}.gif`;
                a.click();
                setRecordingTime(null);
                toast.success("GIF exported successfully!");
            });

            gif.render();

        } catch (error) {
            console.error("GIF export failed:", error);
            toast.error("GIF export failed.");
            setRecordingTime(null);
        }
    };

    const handleDownloadVideo = async () => {
        const element = document.getElementById('vision-craft-canvas');
        if (!element) {
            toast.error("Editor canvas not found.");
            return;
        }

        const duration = 4000; // 4 seconds recording
        const fps = 15; // Lower FPS for better stability during export
        const totalFrames = (duration / 1000) * fps;

        toast.info("Generating video frames... This may take a moment.");

        try {
            const { toCanvas } = await import('html-to-image');

            // Initial capture to get dimensions
            const initialCanvas = await toCanvas(element, { pixelRatio: 1 });
            const width = initialCanvas.width;
            const height = initialCanvas.height;

            const recordCanvas = document.createElement('canvas');
            recordCanvas.width = width;
            recordCanvas.height = height;
            const ctx = recordCanvas.getContext('2d');
            if (!ctx) throw new Error("Could not get canvas context");

            const stream = (recordCanvas as any).captureStream(fps);
            const recorder = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9',
            });

            const chunks: Blob[] = [];
            recorder.ondataavailable = (e) => chunks.push(e.data);
            recorder.onstop = () => {
                const blob = new Blob(chunks, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `vision-craft-motion-${Date.now()}.webm`;
                a.click();
                setRecordingTime(null);
                toast.success("Video exported successfully!");
            };

            recorder.start();

            for (let i = 0; i < totalFrames; i++) {
                const timeInMs = (i / fps) * 1000;
                setRecordingTime(timeInMs);

                // Wait for React render/Browser paint
                await new Promise(r => requestAnimationFrame(r));
                await new Promise(r => setTimeout(r, 30));

                const frameCanvas = await toCanvas(element, { pixelRatio: 1 });
                ctx.clearRect(0, 0, width, height);
                ctx.drawImage(frameCanvas, 0, 0);
            }

            recorder.stop();
        } catch (error) {
            console.error("Video export failed:", error);
            toast.error("Video export failed. Try a standard image download.");
            setRecordingTime(null);
        }
    };

    const handleDownload = async (format: 'png' | 'jpeg' | 'webp' = 'png') => {
        const element = document.getElementById('vision-craft-canvas');
        if (!element) {
            toast.error("Canvas element not found");
            return;
        }

        try {
            const { toPng } = await import('html-to-image');

            // 1. Capture as PNG first (Golden Source)
            const pngDataUrl = await toPng(element, { quality: 1.0, pixelRatio: 1 });

            let finalDataUrl = pngDataUrl;

            // 2. Convert if necessary (JPEG or WebP)
            if (format !== 'png') {
                const img = new Image();
                img.src = pngDataUrl;
                await new Promise((resolve) => { img.onload = resolve; });

                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');

                if (ctx) {
                    ctx.fillStyle = '#000000';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0);
                    finalDataUrl = canvas.toDataURL(`image/${format}`, 0.9);
                }
            }

            const link = document.createElement('a');
            link.download = `vision-craft-edit.${format}`;
            link.href = finalDataUrl;
            link.click();
            toast.success(`Image exported as ${format.toUpperCase()}!`);
        } catch (error) {
            console.error("Download failed:", error);
            toast.error("Failed to download image. Try again.");
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#0E0E10] text-gray-200 font-sans selection:bg-purple-500/30">
            <Header />

            {/* Hidden Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
                accept="image/*"
            />

            <div className="flex-1 flex overflow-hidden">
                <EditorSidebar
                    activeTool={activeTool}
                    setActiveTool={setActiveTool}
                    onReset={handleReset}
                />

                <EditorCanvas
                    image={image}
                    filters={filters}
                    transform={transform}
                    isCropping={isCropping}
                    crop={crop}
                    setCrop={setCrop}
                    onImageLoaded={(el: HTMLImageElement) => imgElementRef.current = el}
                    canvasRef={canvasRef}
                    aspectRatio={aspectRatio}
                    isCircular={false}
                    recordingTime={recordingTime}
                    onFilterChange={(update) => setFilters(prev => ({ ...prev, ...update }))}
                />

                <ToolPanel
                    activeTool={activeTool}
                    filters={filters}
                    setFilters={setFilters}
                    onRotate={() => setTransform(p => ({ ...p, rotate: (p.rotate + 90) % 360 }))}
                    onFlip={(d) => setTransform(p => ({ ...p, [d === 'h' ? 'flipH' : 'flipV']: !p[d === 'h' ? 'flipH' : 'flipV'] }))}
                    transform={transform} // Pass transform object properly if ToolPanel needs it or if we are passing individual handlers
                    setTransform={setTransform} // We might need to pass setTransform if ToolPanel modifies scale directly
                    onCropStart={() => {
                        setIsCropping(true);
                        // Default to Free crop when starting if nothing set
                        if (aspectRatio === undefined && !isCircular) {
                            setAspectRatio(undefined);
                        }
                    }}
                    onCropApply={handleCropConfirm}
                    onCropCancel={() => setIsCropping(false)}
                    isCropping={isCropping}
                    aspectRatio={aspectRatio}
                    setAspectRatio={setAspectRatio}
                    isCircular={isCircular}
                    setIsCircular={setIsCircular}
                    onSave={() => handleDownload('png')}
                    image={image}
                    onImageUpdate={setImage}
                    setCrop={setCrop}
                />
            </div>

            {/* Bottom Bar for Floating Actions */}
            {image && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4 z-50">
                    <Button
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-full shadow-2xl bg-black/60 backdrop-blur-md border border-white/10 hover:bg-black/80 text-white"
                    >
                        <Upload className="w-4 h-4 mr-2" /> Replace
                    </Button>

                    <Button
                        onClick={handleSmartEnhance}
                        className="rounded-full shadow-2xl bg-gradient-to-r from-amber-500 to-orange-500 border border-white/10 hover:scale-105 transition-all text-white font-semibold"
                    >
                        <Wand2 className="w-4 h-4 mr-2" /> Magic Enhance
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                className="rounded-full shadow-2xl bg-gradient-to-r from-purple-600 to-blue-600 border border-white/10 hover:scale-105 transition-all text-white font-semibold px-6"
                            >
                                <Download className="w-4 h-4 mr-2" /> Export <ChevronDown className="w-4 h-4 ml-2 opacity-70" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-black/80 backdrop-blur-xl border-white/20 text-white rounded-xl">
                            <DropdownMenuItem onClick={() => handleDownload('png')} className="hover:bg-white/10 cursor-pointer">
                                <span>PNG (High Quality)</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownload('jpeg')} className="hover:bg-white/10 cursor-pointer">
                                <span>JPG (Compact)</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownload('webp')} className="hover:bg-white/10 cursor-pointer">
                                <span>WEBP (Modern)</span>
                            </DropdownMenuItem>
                            {filters.animationType !== 'none' && (
                                <>
                                    <div className="h-px bg-white/10 my-1" />
                                    <DropdownMenuItem onClick={handleDownloadVideo} className="hover:bg-purple-500/20 cursor-pointer text-purple-400 font-bold">
                                        <Play className="w-4 h-4 mr-2" />
                                        <span>Download Video (WebM)</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleDownloadGif} className="hover:bg-pink-500/20 cursor-pointer text-pink-400 font-bold">
                                        <Film className="w-4 h-4 mr-2" />
                                        <span>Download GIF (Loop)</span>
                                    </DropdownMenuItem>
                                </>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )}

            {!image && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 text-center w-full max-w-lg px-4"
                >
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-200 to-gray-600 mb-4 tracking-tight drop-shadow-2xl"
                    >
                        VisionCraft
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-400 mb-10 text-lg font-light tracking-wide"
                    >
                        Professional AI-Powered Image Editing Suite
                    </motion.p>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium h-12 px-10 rounded-full text-lg shadow-[0_10px_30px_-5px_rgba(167,139,250,0.5)] hover:shadow-[0_10px_40px_-5px_rgba(167,139,250,0.7)] border border-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            <Upload className="w-5 h-5 mr-2.5" />
                            Open Image
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default VisionCraftPage;
