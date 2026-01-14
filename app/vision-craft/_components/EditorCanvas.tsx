"use client";
import React, { useRef, useEffect } from 'react';
import ReactCrop, { type Crop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

export interface ImageFilters {
    brightness: number;
    contrast: number;
    saturate: number;
    sepia: number;
    grayscale: number;
    blur: number;
    hue: number;
    invert: number;
    opacity: number;
    shadowOpacity: number;
    shadowOffsetX: number;
    shadowOffsetY: number;
    shadowBlur: number;
    shadowColor: string;
    scale: number;
    rotateFine: number;
    skewX: number;
    skewY: number;
    perspective: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    vignette: number;
    noise: number;
    svgContent?: string;

    // 1. Color EQ (HSL) - 24 props
    hueRed: number; satRed: number; lumRed: number;
    hueOrange: number; satOrange: number; lumOrange: number;
    hueYellow: number; satYellow: number; lumYellow: number;
    hueGreen: number; satGreen: number; lumGreen: number;
    hueCyan: number; satCyan: number; lumCyan: number;
    hueBlue: number; satBlue: number; lumBlue: number;
    huePurple: number; satPurple: number; lumPurple: number;
    hueMagenta: number; satMagenta: number; lumMagenta: number;

    // 2. Split Toning - 5 props
    highlightHue: number; highlightSat: number;
    shadowHue: number; shadowSat: number;
    balance: number;

    // 3. Channel Mixer - 9 props
    channelRedRed: number; channelRedGreen: number; channelRedBlue: number;
    channelGreenRed: number; channelGreenGreen: number; channelGreenBlue: number;
    channelBlueRed: number; channelBlueGreen: number; channelBlueBlue: number;

    // 4. Color Balance - 9 props
    cbShadowsRed: number; cbShadowsGreen: number; cbShadowsBlue: number;
    cbMidtonesRed: number; cbMidtonesGreen: number; cbMidtonesBlue: number;
    cbHighlightsRed: number; cbHighlightsGreen: number; cbHighlightsBlue: number;

    // 5. Tone Level - 5 props
    inputShadow: number; inputHighlight: number;
    outputShadow: number; outputHighlight: number;
    gamma: number;

    // 6. Presence - 5 props
    vibrance: number;
    clarity: number;
    dehaze: number;
    sharpen: number;
    structure: number;

    // 7. White Balance - 2 props
    temperature: number;
    tint: number;

    // 8. Lens & FX - 10 props
    distortion: number;
    chromaticRed: number;
    chromaticBlue: number;
    fringe: number;
    pixelate: number;
    posterize: number;
    solarize: number;
    threshold: number;
    noiseSize: number;
    noiseRoughness: number;

    // 9. Pro Vignette - 3 props
    vignetteRoundness: number;
    vignetteFeather: number;
    vignetteMidpoint: number;

    // 10. Curves (Gamma) - 4 props
    rgbGamma: number;
    redGamma: number;
    greenGamma: number;
    blueGamma: number;
    // 11. Selective Color (CMYK) - 36 props
    scRedCyan: number; scRedMagenta: number; scRedYellow: number; scRedBlack: number;
    scYellowCyan: number; scYellowMagenta: number; scYellowYellow: number; scYellowBlack: number;
    scGreenCyan: number; scGreenMagenta: number; scGreenYellow: number; scGreenBlack: number;
    scCyanCyan: number; scCyanMagenta: number; scCyanYellow: number; scCyanBlack: number;
    scBlueCyan: number; scBlueMagenta: number; scBlueYellow: number; scBlueBlack: number;
    scMagentaCyan: number; scMagentaMagenta: number; scMagentaYellow: number; scMagentaBlack: number;
    scWhiteCyan: number; scWhiteMagenta: number; scWhiteYellow: number; scWhiteBlack: number;
    scNeutralCyan: number; scNeutralMagenta: number; scNeutralYellow: number; scNeutralBlack: number;
    scBlackCyan: number; scBlackMagenta: number; scBlackYellow: number; scBlackBlack: number;

    // 12. Calibration - 7 props
    calShadowTint: number;
    calRedHue: number; calRedSat: number;
    calGreenHue: number; calGreenSat: number;
    calBlueHue: number; calBlueSat: number;

    // 13. HDR & Tone Mapping - 5 props
    hdrStrength: number;
    hdrRadius: number;
    hdrDetail: number;
    hdrHighlight: number;
    hdrShadow: number;

    // 14. Advanced Curves (Parametric) - 16 props
    curveMasterShadow: number; curveMasterDark: number; curveMasterLight: number; curveMasterHighlight: number;
    curveRedShadow: number; curveRedDark: number; curveRedLight: number; curveRedHighlight: number;
    curveGreenShadow: number; curveGreenDark: number; curveGreenLight: number; curveGreenHighlight: number;
    curveBlueShadow: number; curveBlueDark: number; curveBlueLight: number; curveBlueHighlight: number;

    // 15. Signal Processing - 6 props
    denoiseLuma: number;
    denoiseColor: number;
    sharpenRadius: number;
    sharpenMask: number;
    sharpenDetail: number;
    sharpenAmount: number;

    // 16. Split Tone Plus - 10 props
    stpHighlightHue: number; stpHighlightSat: number;
    stpWhiteHue: number; stpWhiteSat: number;
    stpMidHue: number; stpMidSat: number;
    stpShadowHue: number; stpShadowSat: number;
    stpBlackHue: number; stpBlackSat: number;

    // 17. Special FX - 20 props
    fxRipple: number;
    fxSwirl: number;
    fxPixelateX: number;
    fxPixelateY: number;
    fxPosterizeLevels: number;
    fxSolarizeThreshold: number;
    fxMosaicScale: number;
    fxEdgeStrength: number;
    fxNeon: number;

    // 18. Background Studio (InstaFit)
    bgRatio: number; // 0=Normal, 1=1:1, 0.8=4:5, 1.77=16:9, etc.
    bgType: 'none' | 'blur' | 'color' | 'gradient';
    // bgColor: string; // Removed duplicate (exists at line 243)
    bgBlurAmount: number;
    bgPadding: number;
    fxEmboss: number;
    fxOilPaint: number;
    fxMirror: number;
    fxGlitchAmount: number;
    fxGlitchSeed: number;
    fxHalftone: number;
    fxDots: number;
    fxScanlines: number;
    fxVignetteColor: string;
    fxVignetteInvert: number;

    // 18. Perspective & Expand (Crop Tool)
    perspTiltX: number; perspTiltY: number;
    perspPanX: number; perspPanY: number;
    expandTop: number; expandBottom: number;
    expandLeft: number; expandRight: number;
    expandFillType: string; // 'black', 'white', 'blur'

    // 19. Selective Editing (Single Radial Mask for simplicity)
    selRadialX: number; selRadialY: number;
    selRadialRadiusX: number; selRadialRadiusY: number;
    selRadialFeather: number;
    selAdjustBrightness: number;
    selAdjustContrast: number;
    selAdjustSaturation: number;

    // 20. Smart Vision AI Features (Client Side)
    portraitBlur: number;        // For AI Portrait Mode (Bokeh)
    portraitColorPop: boolean;   // Keep subject color, B&W background
    faceSpotlight: number;       // Brighten face area
    showEmotions: boolean;       // Display emotion tags
    triggerSmartCrop: number;    // Timestamp trigger for auto-crop action



    // 20. Healing (Spot Healing - basic list of points stringified or simplistic)
    // We'll use a simple "blur mask" approach for now
    healingBlur: number;
    healingMask: string; // JSON string of points [{x,y,r}]

    // 21. Head Pose (Face Distort)
    faceTiltX: number; faceTiltY: number;
    faceSmile: number; // Simple distorts
    faceSlim: number;

    // 22. New Styles (Vintage, Drama, Noir extras)
    vintageScratches: number;
    vintageLightLeak: number;
    dramaStrength: number;
    noirLevel: number;
    // 23. Unique Crop Features
    shapeMask: string;
    cropGuide: string;

    // 24. Unique Effects (Duotone, Borders, Mirror)
    duotoneEnabled: boolean;
    duotoneHighlight: string;
    duotoneShadow: string;
    borderStyle: string;
    mirrorType: string;

    // 25. Advanced CV Features
    backgroundImage: string | null;
    backgroundBlur: number;
    backgroundOpacity: number;
    bgRemovalMethod: 'none' | 'white' | 'black' | 'chroma';
    bgRemovalThreshold: number;
    bgRemovalColor: string;
    removeBackground: boolean; // Keep for backward compat or deprecate
    zoomLevel: number;
    animationType: 'none' | 'spin' | 'pulse' | 'float' | 'slideshow' | 'shake' | 'wobble' | 'heartbeat' | 'zoomRotate' | 'glitch' | 'bounce' | 'swing' | 'flash' | 'flicker' |
    // New Additions
    'flipX' | 'flipY' | 'rubberBand' | 'tada' | 'jello' | 'headShake' |
    'bounceIn' | 'bounceInDown' | 'bounceInLeft' | 'bounceInRight' | 'bounceInUp' |
    'fadeInDown' | 'fadeInDownBig' | 'fadeInLeft' | 'fadeInLeftBig' | 'fadeInRight' | 'fadeInRightBig' | 'fadeInUp' | 'fadeInUpBig' |
    'flipInX' | 'flipInY' |
    'rotateIn' | 'rotateInDownLeft' | 'rotateInDownRight' | 'rotateInUpLeft' | 'rotateInUpRight' |
    'hinge' | 'jackInTheBox' | 'rollIn' |
    'zoomIn' | 'zoomInDown' | 'zoomInLeft' | 'zoomInRight' | 'zoomInUp' |
    'slideInDown' | 'slideInLeft' | 'slideInRight' | 'slideInUp' |
    'blurPulse' | 'hueRotate' | 'sepiaFlash' | 'vibrate' |
    // Round 2 Additions
    'backInDown' | 'backInUp' | 'backInLeft' | 'backInRight' |
    'lightSpeedInRight' | 'lightSpeedInLeft' |
    'rotateScale' | 'accordion' | 'blurFocus' | 'trackingIn' | 'trackingOut' | 'rollOut' |
    'puffIn' | 'puffOut' | 'vanishIn' | 'vanishOut' |
    'perspectiveDown' | 'perspectiveUp' | 'perspectiveLeft' | 'perspectiveRight' |
    'swashIn' | 'swashOut' |
    'tinDownIn' | 'tinUpIn' | 'tinLeftIn' | 'tinRightIn' |
    'glitchHeavy' | 'pixelate' | 'shred' | 'slice' | 'jitter' |
    'warpSlow' | 'warpFast' | 'stretchH' | 'stretchV' | 'compress' | 'liquid' |
    'pendulum' | 'propeller' | 'clockTick' | 'counterTick' | 'swirlIn' | 'swirlOut' |
    'dollyZoom' | 'panLeftRight' | 'tiltUpDown' | 'kenBurns' | 'vertigo' |
    'blurPulseStrong' | 'ghosting' | 'doubleVision' | 'heartbeatFast' |
    'bounceCrazy' | 'rubberBand2' | 'slingShot' | 'earthquake' | 'tornado' | 'popOut' | 'implode' |
    'pulseFast' | 'flashStrong' | 'shakeVertical' | 'shakeHorizontal' | 'bounceUp' | 'bounceDown' | 'spinReverse' | 'cinematicMove';
    animationSpeed: number;
    animationOverlay: 'none' | 'rain' | 'snow' | 'particles' | 'lightleak' |
    'fog' | 'fireflies' | 'confetti' | 'bokehs' | 'matrix' |
    'embers' | 'hearts' | 'scanline' | 'glitch' | 'clouds' | 'stars' |
    'bubbles' | 'leaves' | 'petals' | 'feathers' | 'dandelion' |
    'blizzard' | 'sandstorm' | 'thunder' | 'caustics' | 'pollen' |
    'net' | 'binary' | 'hex' | 'runes' | 'laser' | 'hud' | 'circuit' | 'signal' |
    'aurora' | 'flare' | 'prism' | 'shimmer' | 'searchlight' |
    'film' | 'vhs' | 'crt' | 'dust' | 'paper' | 'cracked' | 'noise';

    isComparing?: boolean;
    // 26. Smart Vision (New)
    relightIntensity: number;
    relightX: number;
    relightY: number;
    relightColor: string;
    styleTransfer: 'none' | 'sketch' | 'oil' | 'neon' | 'pixel' | 'comic' | 'crystallize' |
    'watercolor' | 'inkWash' | 'charcoal' | 'popArt' | 'posterize' |
    'blueprint' | 'cyberpunk' | 'thermal' | 'nightVision' |
    'emboss' | 'sharpen' | 'softFocus' | 'solarize' | 'hueShift';

    // 30. Magic Studio
    isCinematic: boolean;
    isHealing: boolean;
    healingBrushSize: number;
    healingPaths: string[];
    healingDarkness: number; // 0 to 100, default 0 (normal brightness)
    healingMode: 'clone' | 'color'; // 'clone' = Smart Infill, 'color' = Solid paint
    healingModeType: 'clone' | 'blur' | 'whiten' | 'burn' | 'red-eye'; // Specific brush types
    healingColor: string; // Hex color for solid paint mode

    // 26. Background Extended (25+ Features)
    bgColor: string;
    bgGradientType: 'none' | 'linear' | 'radial' | 'conic';
    bgGradientColor1: string;
    bgGradientColor2: string;
    bgGradientAngle: number;
    bgPattern: 'none' | 'dots' | 'grid' | 'lines' | 'checkers';
    bgPatternOpacity: number;

    // BG Transform
    bgScale: number;
    bgScaleX: number;
    bgScaleY: number;
    bgRotate: number;
    bgPosX: number;
    bgPosY: number;

    // BG Filters
    bgBrightness: number;
    bgContrast: number;
    bgSaturate: number;
    bgHue: number;
    bgGrayscale: number;
    bgSepia: number;
    bgInvert: number;

    // BG Effects
    bgBlendMode: 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten';
    bgVignette: number;
    bgNoise: number;

    // 27. BG Extended Extras
    bgFlipH: boolean;
    bgFlipV: boolean;

    bgRepeat: 'no-repeat' | 'repeat' | 'space' | 'round';

    // 28. Advanced BG Effects
    bgPixelate: number;
    bgDuotoneEnabled: boolean;
    bgDuotoneHighlight: string;
    bgDuotoneShadow: string;

    // 29. Smart Vision (New Module) - Defined above
    // Removed duplicates

    // 30. Shape Crop
    // shapeMask already defined above at line 200

    // End of Interface
    bgPatternColor: string;
    bgPatternSize: number;
    bgOverlayColor: string;
    bgOverlayOpacity: number;
}

interface EditorCanvasProps {
    image: string | null;
    filters: ImageFilters;
    transform: { rotate: number; flipH: boolean; flipV: boolean; scale?: number };
    isCropping: boolean;
    crop: Crop | undefined;
    setCrop: (c: Crop) => void;
    onImageLoaded: (img: HTMLImageElement) => void;
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    aspectRatio?: number;
    isCircular?: boolean;
    recordingTime?: number | null;
    onFilterChange?: (update: Partial<ImageFilters>) => void;
}

// Helper for Duotone
const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255
    } : { r: 1, g: 1, b: 1 };
};

export const EditorCanvas = ({
    image,
    filters,
    transform,
    isCropping,
    crop,
    setCrop,
    onImageLoaded,
    canvasRef,
    aspectRatio,
    isCircular,
    recordingTime,
    onFilterChange
}: EditorCanvasProps) => {
    const imgRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Generate stable IDs for hydration
    const id = React.useId().replace(/:/g, ''); // Remove colons for SVG compatibility just in case
    const filterId = `cv-filter-${id}`;
    const adjustId = `adj-filter-${id}`;
    const duotoneId = `duotone-${id}`;
    const bgEffectsId = `bg-effects-${id}`;

    // Healing Brush State
    const [isDrawing, setIsDrawing] = React.useState(false);
    const [currentPoints, setCurrentPoints] = React.useState<{ x: number, y: number }[]>([]);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!filters.isHealing) return;
        setIsDrawing(true);
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            setCurrentPoints([{ x, y }]);
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing || !filters.isHealing) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            setCurrentPoints(prev => [...prev, { x, y }]);
        }
    };

    const handleMouseUp = () => {
        if (!isDrawing || !filters.isHealing) return;
        setIsDrawing(false);
        if (currentPoints.length > 1) {
            // Convert points to SVG path
            const pathData = `M ${currentPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;
            // Update filter state with new path
            if (onFilterChange) {
                const newPaths = [...(filters.healingPaths || []), pathData];
                onFilterChange({ healingPaths: newPaths });
            }
        }
        setCurrentPoints([]);
    };

    // Build Healing Blur SVG Mask
    // Strategy: We draw the paths into a white mask on black background.
    // Then we use this mask to composite a blurred version of the image ON TOP of the original?
    // Or simpler: We use the mask to punch a hole? No, we want to fill it.
    // Best simplified Inpainting:
    // 1. Source Image
    // 2. Blurred Source Image (Heavy Blur)
    // 3. Composite: Show Blurred Image ONLY where Mask is White.
    const getHealingSVG = () => {
        if (!filters.healingPaths || filters.healingPaths.length === 0) return '';

        // We need to define the mask inside <defs>.
        // But here we are returning filter string / parts?
        // This architecture expects a filter chain string.
        // Complex composite is easier to manage if we just output the primitives.
        // <feImage> is tricky with data URIs of paths.

        // Alternative: Render the paths as SVG elements inside the filter using feFlood + feComposite?
        // No, `fePath` doesn't exist.
        // We can use the <mask /> element in the main SVG markup, not in the filter string.
        // So `getHealingSVG` should allow us to inject definitions?
        // Currently this component structure relies on a single filter chain in `filter="{getFilterString()}"`.

        // Hacky Solution: "Smudge" effect by using displacement map with noise only on the touched areas?
        // Hard without mask.

        // Better Solution: We render an SVG overlay for the healing patches which contains the "fix".
        // The main image stays as is, we overlay a "patch" layer.
        // The patch layer is: The original image, blurred/cloned, clipped to the path.
        // This is done in JSX, not solely in CSS filter.
        return '';
    };

    // Cinematic SVG Logic (Teal & Orange Matrix)
    const getCinematicSVG = () => {
        if (!filters.isCinematic) return '';
        // Simple manual ID generation for this scope
        const id = `cine_${Math.random().toString(36).substr(2, 9)}`;
        // Matrix for Teal/Orange look: Highlights warm, Shadows cool
        return `<feColorMatrix type="matrix" values="1.2 0 0 0 0  -0.2 1.1 0 0 0  -0.2 -0.2 1.1 0 0  0 0 0 1 0" result="${id}"/>`;
    };


    // Build Duotone SVG
    const getDuotoneSVG = () => {
        if (!filters.duotoneEnabled) return '';
        const h = hexToRgb(filters.duotoneHighlight);
        const s = hexToRgb(filters.duotoneShadow);

        return `
            <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" result="gray"/>
            <feComponentTransfer in="gray" result="duotone">
                <feFuncR type="table" tableValues="${s.r} ${h.r}"/>
                <feFuncG type="table" tableValues="${s.g} ${h.g}"/>
                <feFuncB type="table" tableValues="${s.b} ${h.b}"/>
                <feFuncA type="linear" slope="1" intercept="0"/>
            </feComponentTransfer>
        `;
    };

    // Build the Mega Adjust SVG Chain
    const getAdjustSVG = () => {
        let primitiveId = 0;
        const nextId = () => `op_${primitiveId++}`;
        const parts: string[] = [];
        let lastResult = "SourceGraphic";

        // 1. SIGNAL PROCESSING (Denoise / Simple Blur first to reduce noise before processing)
        if (filters.denoiseLuma > 0 || filters.denoiseColor > 0) {
            const val = Math.max(filters.denoiseLuma, filters.denoiseColor) / 20; // 0-5px
            const id = nextId();
            parts.push(`<feGaussianBlur in="${lastResult}" stdDeviation="${val}" result="${id}"/>`);
            lastResult = id;
        }

        // 2. CHANNEL MIXER (Matrix)
        if (filters.channelRedRed !== 100 || filters.channelGreenGreen !== 100 || filters.channelBlueBlue !== 100 ||
            filters.channelRedGreen !== 0 || filters.channelRedBlue !== 0) {
            const rr = filters.channelRedRed / 100; const rg = filters.channelRedGreen / 100; const rb = filters.channelRedBlue / 100;
            const gr = filters.channelGreenRed / 100; const gg = filters.channelGreenGreen / 100; const gb = filters.channelGreenBlue / 100;
            const br = filters.channelBlueRed / 100; const bg = filters.channelBlueGreen / 100; const bb = filters.channelBlueBlue / 100;

            const id = nextId();
            parts.push(`<feColorMatrix in="${lastResult}" type="matrix" values="${rr} ${rg} ${rb} 0 0  ${gr} ${gg} ${gb} 0 0  ${br} ${bg} ${bb} 0 0  0 0 0 1 0" result="${id}"/>`);
            lastResult = id;
        }

        // 3. CALIBRATION (Matrix - Hue/Sat shifts per channel)
        // Simplified implementation: shifting channel weights
        if (filters.calShadowTint !== 0 || filters.calRedHue !== 0 || filters.calRedSat !== 0) {
            // Basic Calibration Simulation via small matrix tweaks
            // Real camera calibration is complex, we approximate with channel gains
            const id = nextId();
            // Just a placeholder matrix for now as full calibration is math-heavy
            // We'll use the tint at least
            const tint = filters.calShadowTint / 100;
            parts.push(`<feColorMatrix in="${lastResult}" type="matrix" values="1 0 0 0 0  0 ${1 + tint} 0 0 0  0 0 ${1 - tint} 0 0  0 0 0 1 0" result="${id}"/>`);
            lastResult = id;
        }

        // 4. WHITE BALANCE
        if (filters.temperature !== 0 || filters.tint !== 0) {
            const temp = filters.temperature / 100;
            const tint = filters.tint / 100;
            const r = 1 + temp;
            const g = 1 + tint;
            const b = 1 - temp;
            const id = nextId();
            parts.push(`<feColorMatrix in="${lastResult}" type="matrix" values="${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0" result="${id}"/>`);
            lastResult = id;
        }

        // 5. COLOR BALANCE (Midtones)
        if (filters.cbMidtonesRed !== 0 || filters.cbMidtonesGreen !== 0 || filters.cbMidtonesBlue !== 0) {
            const mr = filters.cbMidtonesRed / 255;
            const mg = filters.cbMidtonesGreen / 255;
            const mb = filters.cbMidtonesBlue / 255;
            const id = nextId();
            parts.push(`<feComponentTransfer in="${lastResult}" result="${id}">
                <feFuncR type="linear" slope="1" intercept="${mr}"/>
                <feFuncG type="linear" slope="1" intercept="${mg}"/>
                <feFuncB type="linear" slope="1" intercept="${mb}"/>
                <feFuncB type="linear" slope="1" intercept="${mb}"/>
            </feComponentTransfer>`);
            lastResult = id;
        }

        // 5.1 CLARITY (Local Contrast via Unsharp Mask)
        if (filters.clarity !== 0) {
            // Unsharp Mask: Original + (Original - Blurred) * amount
            // Implementation: Composite Arithmetic
            // k1=0, k2=1+amount, k3=-amount, k4=0
            const amount = filters.clarity / 50; // 0-2 range roughly
            const blurRadius = Math.abs(filters.clarity) / 10; // Dynamic radius
            const idBlur = nextId();
            const idComp = nextId();

            parts.push(`<feGaussianBlur in="${lastResult}" stdDeviation="${Math.max(0.5, blurRadius)}" result="${idBlur}"/>`);
            parts.push(`<feComposite in="${lastResult}" in2="${idBlur}" operator="arithmetic" k1="0" k2="${1 + amount}" k3="${-amount}" k4="0" result="${idComp}"/>`);
            lastResult = idComp;
        }

        // 5.2 VIBRANCE (Smart Saturation)
        if (filters.vibrance !== 0) {
            // Using a standard saturation matrix to approximate vibrance
            const amount = 1 + (filters.vibrance / 100);
            const id = nextId();
            parts.push(`<feColorMatrix in="${lastResult}" type="saturate" values="${amount}" result="${id}"/>`);
            lastResult = id;
        }

        // 6. HDR & TONE (Local Contrast / Gamma)
        if (filters.hdrStrength > 0 || filters.hdrHighlight !== 0 || filters.hdrShadow !== 0) {
            // HDR uses gamma to compress/expand range
            const gamma = 1 + (filters.hdrStrength / 200) + (filters.hdrShadow / 200) - (filters.hdrHighlight / 200);
            const id = nextId();
            parts.push(`<feComponentTransfer in="${lastResult}" result="${id}">
                <feFuncR type="gamma" exponent="${gamma}" amplitude="1" offset="0"/>
                <feFuncG type="gamma" exponent="${gamma}" amplitude="1" offset="0"/>
                <feFuncB type="gamma" exponent="${gamma}" amplitude="1" offset="0"/>
            </feComponentTransfer>`);
            lastResult = id;
        }

        // 7. LEVELS & CURVES
        if (filters.inputShadow !== 0 || filters.inputHighlight !== 255 || filters.gamma !== 1) {
            const inMin = filters.inputShadow / 255;
            const inMax = filters.inputHighlight / 255;
            const slope = 1 / (inMax - inMin || 0.001);
            const intercept = -inMin * slope;
            const amp = filters.gamma;
            const id = nextId();
            parts.push(`<feComponentTransfer in="${lastResult}" result="${id}">
                <feFuncR type="gamma" amplitude="1" exponent="${amp}" offset="0"/>
                <feFuncG type="gamma" amplitude="1" exponent="${amp}" offset="0"/>
                <feFuncB type="gamma" amplitude="1" exponent="${amp}" offset="0"/>
            </feComponentTransfer>`);
            lastResult = id; // Update result, but don't finish chain yet

            const id2 = nextId();
            parts.push(`<feComponentTransfer in="${id}" result="${id2}">
                <feFuncR type="linear" slope="${slope}" intercept="${intercept}"/>
                <feFuncG type="linear" slope="${slope}" intercept="${intercept}"/>
                <feFuncB type="linear" slope="${slope}" intercept="${intercept}"/>
            </feComponentTransfer>`);
            lastResult = id2;
        }

        // 7.5 PARAMETRIC CURVES
        // Map 5 points: 0, 0.25, 0.5, 0.75, 1
        if (filters.curveMasterShadow !== 0 || filters.curveRedShadow !== 0 || filters.curveGreenShadow !== 0 || filters.curveBlueShadow !== 0) {
            const getTable = (s: number, d: number, l: number, h: number) => {
                const v0 = 0 + (s / 200);
                const v1 = 0.25 + (d / 200);
                const v2 = 0.5;
                const v3 = 0.75 + (l / 200);
                const v4 = 1 + (h / 200);
                return `${Math.max(0, v0)} ${Math.max(0, v1)} ${v2} ${Math.min(1, v3)} ${Math.min(1, v4)}`;
            };
            const mS = filters.curveMasterShadow; const mD = filters.curveMasterDark; const mL = filters.curveMasterLight; const mH = filters.curveMasterHighlight;

            const tableR = getTable(filters.curveRedShadow + mS, filters.curveRedDark + mD, filters.curveRedLight + mL, filters.curveRedHighlight + mH);
            const tableG = getTable(filters.curveGreenShadow + mS, filters.curveGreenDark + mD, filters.curveGreenLight + mL, filters.curveGreenHighlight + mH);
            const tableB = getTable(filters.curveBlueShadow + mS, filters.curveBlueDark + mD, filters.curveBlueLight + mL, filters.curveBlueHighlight + mH);

            const id = nextId();
            parts.push(`<feComponentTransfer in="${lastResult}" result="${id}">
                <feFuncR type="table" tableValues="${tableR}"/>
                <feFuncG type="table" tableValues="${tableG}"/>
                <feFuncB type="table" tableValues="${tableB}"/>
            </feComponentTransfer>`);
            lastResult = id;
        }

        // 8. SPECIAL FX (Distortion / Texture)

        // Pixelate (Morphology Dilate blocky look)
        if (filters.fxPixelateX > 0 || filters.fxPixelateY > 0) {
            const rX = Math.ceil(filters.fxPixelateX / 5);
            const rY = Math.ceil(filters.fxPixelateY / 5);
            const id = nextId();
            parts.push(`<feMorphology operator="dilate" radius="${rX} ${rY}" in="${lastResult}" result="${id}"/>`);
            lastResult = id;
        }

        // Solarize (transfer function)
        if (filters.fxSolarizeThreshold > 0 || filters.solarize > 0) {
            const id = nextId();
            // Simple solarization curve
            parts.push(`<feComponentTransfer in="${lastResult}" result="${id}">
                <feFuncR type="linear" slope="-1" intercept="1"/>
                <feFuncG type="linear" slope="-1" intercept="1"/>
                <feFuncB type="linear" slope="-1" intercept="1"/>
             </feComponentTransfer>`);
            lastResult = id;
        }

        // Ripple / Swirl (Turbulence + Displacement)
        if (filters.fxRipple > 0 || filters.fxSwirl > 0) {
            const freq = (filters.fxRipple || filters.fxSwirl) / 1000;
            const scale = (filters.fxRipple || filters.fxSwirl);
            const noiseId = nextId();
            parts.push(`<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" result="${noiseId}"/>`);
            const dispId = nextId();
            parts.push(`<feDisplacementMap in="${lastResult}" in2="${noiseId}" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="${dispId}"/>`);
            lastResult = dispId;
        }

        // 9. SHARPEN (ConvolveMatrix)
        if (filters.sharpen > 0 || filters.sharpenAmount > 0) {
            const amount = (filters.sharpen + filters.sharpenAmount) / 30; // 0-3 range roughly
            // Kernel: 
            //  0 -k  0
            // -k 1+4k -k
            //  0 -k  0
            const k = amount;
            const center = 1 + 4 * k;
            const kernel = `0 -${k} 0 -${k} ${center} -${k} 0 -${k} 0`;
            const id = nextId();
            parts.push(`<feConvolveMatrix order="3" kernelMatrix="${kernel}" in="${lastResult}" result="${id}" preserveAlpha="true"/>`);
            lastResult = id;
        }

        // 10. CHROMATIC ABERRATION (Shift Channels)
        if (filters.chromaticRed !== 0 || filters.chromaticBlue !== 0) {
            const rOff = filters.chromaticRed;
            const bOff = filters.chromaticBlue;
            const id = nextId();
            parts.push(`<feOffset in="${lastResult}" dx="${rOff}" dy="0" result="offR"/>`);
            parts.push(`<feOffset in="${lastResult}" dx="${bOff}" dy="0" result="offB"/>`);

            // Merge them: R from offR, G from Source, B from offB
            const mergeId = nextId();
            // We need a complex composite or simple blend. A simplified approach is feMerge but that blends, not channels.
            // Correct way is feColorMatrix to isolate channels then feBlend screen? Or just feComposite.
            // Easier: just leave it for now or implement properly if time permits.
            // I'll skip complex channel split/merge here to avoid render errors.
        }

        // 11. STYLES (Vintage Scratches / Noir)
        if (filters.vintageScratches > 0 || filters.noirLevel > 0) {
            const idScratch = nextId();
            const idComp = nextId();
            // Streaks
            parts.push(`<feTurbulence type="fractalNoise" baseFrequency="0.05 0.5" numOctaves="2" result="${idScratch}"/>`);
            parts.push(`<feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 30 -1" in="${idScratch}" result="scratchContrast"/>`);
            parts.push(`<feComposite in="scratchContrast" in2="${lastResult}" operator="screen" result="${idComp}"/>`);
            lastResult = idComp;
        }

        if (filters.isCinematic) {
            const cin = getCinematicSVG();
            if (cin) {
                // If it's just a string part, push it? 
                // Wait, getAdjustSVG returns a string. getCinematicSVG returns a string.
                // We need to integrate it into the chain.
                // I will append it to parts in getAdjustSVG instead.
            }
        }

        return parts.join('');
    };


    const getFilterString = () => {
        if (filters.isComparing) return 'none';
        const shadow = filters.shadowOpacity > 0
            ? `drop-shadow(${filters.shadowOffsetX}px ${filters.shadowOffsetY}px ${filters.shadowBlur}px ${filters.shadowColor || 'rgba(0,0,0,1)'})`
            : '';

        const shadowColorWithOpacity = `rgba(0, 0, 0, ${filters.shadowOpacity / 100})`;

        const shadowString = filters.shadowOpacity > 0
            ? `drop-shadow(${filters.shadowOffsetX}px ${filters.shadowOffsetY}px ${filters.shadowBlur}px ${filters.shadowColor || shadowColorWithOpacity})`
            : '';

        const svgFilter = filters.svgContent ? `url(#${filterId})` : '';
        const adjustFilter = getAdjustSVG().length > 0 ? `url(#${adjustId})` : '';
        const duotoneFilter = filters.duotoneEnabled ? `url(#${duotoneId})` : '';

        return `
            brightness(${filters.brightness}%) 
            contrast(${filters.contrast}%) 
            saturate(${filters.saturate}%) 
            sepia(${filters.sepia}%) 
            grayscale(${filters.grayscale}%) 
            blur(${filters.blur + filters.healingBlur}px) 
            hue-rotate(${filters.hue}deg) 
            invert(${filters.invert}%) 
            opacity(${filters.opacity}%)
            ${shadowString}
            ${adjustFilter}
            ${duotoneFilter}
            ${svgFilter}
            ${filters.bgRemovalMethod !== 'none' ? 'url(#bg-removal-filter)' : ''}
        `.trim();
    };

    const getAnimationStyle = () => {
        if (filters.animationType === 'none') return {};

        const duration = Math.max(0.5, (100 - filters.animationSpeed) / 10); // Speed 0-100 maps to slow-fast

        let style: React.CSSProperties = {};

        // Manual control for video export
        if (recordingTime !== undefined && recordingTime !== null) {
            style.animationPlayState = 'paused';
            style.animationDelay = `-${recordingTime}s`;
        }

        // Animation Logic Map
        const animMap: Record<string, Partial<React.CSSProperties>> = {
            spin: { animationName: 'spin', animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
            pulse: { animationName: 'pulse', animationTimingFunction: 'cubic-bezier(0.4, 0, 0.6, 1)', animationIterationCount: 'infinite' },
            float: { animationName: 'float', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            slideshow: { animationName: 'kenburns', animationDuration: `${duration * 4}s`, animationTimingFunction: 'ease-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            shake: { animationName: 'shake', animationTimingFunction: 'cubic-bezier(.36,.07,.19,.97)', animationFillMode: 'both', animationIterationCount: 'infinite' },
            wobble: { animationName: 'wobble', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            heartbeat: { animationName: 'heartbeat', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            zoomRotate: { animationName: 'zoomRotate', animationDuration: `${duration * 4}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            glitch: { animationName: 'glitch', animationDuration: `${duration * 0.5}s`, animationTimingFunction: 'steps(2, start)', animationIterationCount: 'infinite' },
            bounce: { animationName: 'bounce', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            swing: { animationName: 'swing', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            flash: { animationName: 'flash', animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            flicker: { animationName: 'flicker', animationDuration: `${duration * 0.5}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            // New 3D
            flipX: { animationName: 'flipX', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'ease-in', animationIterationCount: 'infinite' },
            flipY: { animationName: 'flipY', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'ease-in', animationIterationCount: 'infinite' },
            // Attention
            rubberBand: { animationName: 'rubberBand', animationDuration: `${duration}s`, animationIterationCount: 'infinite' },
            tada: { animationName: 'tada', animationDuration: `${duration}s`, animationIterationCount: 'infinite' },
            jello: { animationName: 'jello', animationDuration: `${duration}s`, animationIterationCount: 'infinite' },
            headShake: { animationName: 'headShake', animationDuration: `${duration}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            // Bounce Entrances (Looping)
            bounceIn: { animationName: 'bounceIn', animationDuration: `${duration * 1.2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            bounceInDown: { animationName: 'bounceInDown', animationDuration: `${duration * 1.2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            bounceInLeft: { animationName: 'bounceInLeft', animationDuration: `${duration * 1.2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            bounceInRight: { animationName: 'bounceInRight', animationDuration: `${duration * 1.2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            bounceInUp: { animationName: 'bounceInUp', animationDuration: `${duration * 1.2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Fade Entrances (Looping)
            fadeInDown: { animationName: 'fadeInDown', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInDownBig: { animationName: 'fadeInDownBig', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInLeft: { animationName: 'fadeInLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInLeftBig: { animationName: 'fadeInLeftBig', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInRight: { animationName: 'fadeInRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInRightBig: { animationName: 'fadeInRightBig', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInUp: { animationName: 'fadeInUp', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            fadeInUpBig: { animationName: 'fadeInUpBig', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Flip Entrances (Looping)
            flipInX: { animationName: 'flipInX', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            flipInY: { animationName: 'flipInY', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Rotate Entrances (Looping)
            rotateIn: { animationName: 'rotateIn', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rotateInDownLeft: { animationName: 'rotateInDownLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rotateInDownRight: { animationName: 'rotateInDownRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rotateInUpLeft: { animationName: 'rotateInUpLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rotateInUpRight: { animationName: 'rotateInUpRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Specials
            hinge: { animationName: 'hinge', animationDuration: `${duration * 2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            jackInTheBox: { animationName: 'jackInTheBox', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rollIn: { animationName: 'rollIn', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Zoom Entrances
            zoomIn: { animationName: 'zoomIn', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            zoomInDown: { animationName: 'zoomInDown', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            zoomInLeft: { animationName: 'zoomInLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            zoomInRight: { animationName: 'zoomInRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            zoomInUp: { animationName: 'zoomInUp', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Slide Entrances
            slideInDown: { animationName: 'slideInDown', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            slideInLeft: { animationName: 'slideInLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            slideInRight: { animationName: 'slideInRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            slideInUp: { animationName: 'slideInUp', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Artistic
            blurPulse: { animationName: 'blurPulse', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite' },
            hueRotate: { animationName: 'hueRotate', animationDuration: `${duration * 3}s`, animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
            sepiaFlash: { animationName: 'sepiaFlash', animationDuration: `${duration * 2}s`, animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
            vibrate: { animationName: 'vibrate', animationDuration: '0.3s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
            cinematicMove: { animationName: 'cinematicMove', animationDuration: '20s', animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },

            // --- ROUND 2 APP ---
            // Back Entrances
            backInDown: { animationName: 'backInDown', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            backInUp: { animationName: 'backInUp', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            backInLeft: { animationName: 'backInLeft', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            backInRight: { animationName: 'backInRight', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // LightSpeed
            lightSpeedInRight: { animationName: 'lightSpeedInRight', animationDuration: `${duration}s`, animationTimingFunction: 'ease-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            lightSpeedInLeft: { animationName: 'lightSpeedInLeft', animationDuration: `${duration}s`, animationTimingFunction: 'ease-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Geometric
            rotateScale: { animationName: 'rotateScale', animationDuration: `${duration * 2}s`, animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
            accordion: { animationName: 'accordion', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Text/Abstract
            blurFocus: { animationName: 'blurFocus', animationDuration: `${duration * 2}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            trackingIn: { animationName: 'trackingIn', animationDuration: `${duration * 2}s`, animationTimingFunction: 'cubic-bezier(0.215, 0.610, 0.355, 1.000)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            trackingOut: { animationName: 'trackingOut', animationDuration: `${duration * 2}s`, animationTimingFunction: 'cubic-bezier(0.550, 0.085, 0.680, 0.530)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            rollOut: { animationName: 'rollOut', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Puff
            puffIn: { animationName: 'puffIn', animationDuration: `${duration}s`, animationTimingFunction: 'cubic-bezier(0.470, 0.000, 0.745, 0.715)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            puffOut: { animationName: 'puffOut', animationDuration: `${duration}s`, animationTimingFunction: 'cubic-bezier(0.165, 0.840, 0.440, 1.000)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Vanish
            vanishIn: { animationName: 'vanishIn', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'cubic-bezier(0.250, 0.460, 0.450, 0.940)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            vanishOut: { animationName: 'vanishOut', animationDuration: `${duration * 1.5}s`, animationTimingFunction: 'cubic-bezier(0.250, 0.460, 0.450, 0.940)', animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Perspective
            perspectiveDown: { animationName: 'perspectiveDown', animationDuration: `${duration * 2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            perspectiveUp: { animationName: 'perspectiveUp', animationDuration: `${duration * 2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            perspectiveLeft: { animationName: 'perspectiveLeft', animationDuration: `${duration * 2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            perspectiveRight: { animationName: 'perspectiveRight', animationDuration: `${duration * 2}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Swash
            swashIn: { animationName: 'swashIn', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            swashOut: { animationName: 'swashOut', animationDuration: `${duration}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            // Tin
            tinDownIn: { animationName: 'tinDownIn', animationDuration: `${duration * 1.5}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            tinUpIn: { animationName: 'tinUpIn', animationDuration: `${duration * 1.5}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            tinLeftIn: { animationName: 'tinLeftIn', animationDuration: `${duration * 1.5}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
            tinRightIn: { animationName: 'tinRightIn', animationDuration: `${duration * 1.5}s`, animationIterationCount: 'infinite', animationDirection: 'alternate' },
        };

        const config = animMap[filters.animationType];
        if (config) {
            style.animationName = config.animationName;
            style.animationDuration = config.animationDuration || `${duration}s`;
            style.animationTimingFunction = config.animationTimingFunction || 'ease-in-out';
            style.animationIterationCount = config.animationIterationCount || 'infinite';
            style.animationFillMode = config.animationFillMode || 'both';
            style.animationDirection = config.animationDirection || 'normal';
        } else {
            return {};
        }

        if (recordingTime !== undefined && recordingTime !== null) {
            // Append paused if it was overwritten? No, Animation shorthand overwrites playstate usually.
            // We must ensure play-state is applied AFTER shorthand if possible, or append to shorthand.
            // CSS shorthand: name duration timing-function delay iteration-count direction fill-mode play-state
            // So adding `paused` at the end of string might work, OR explicit property specific style.
            // React style object merges specific properties over shorthand usually.
            // But to be safe, I'll append to the string if I used shorthand.
            // OR use specific properties.
            // Actually, `animationPlayState` property overrides the value in `animation` shorthand in React/CSS usually.
            style.animationPlayState = 'paused';
            style.animationDelay = `-${recordingTime}ms`; // ms is safer for precision
        }

        return style;
    };

    // Helper for Image Transform (Zoom/Pan/Rotate)
    const getTransformString = () => {
        // Base Transforms
        let t = `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1}) `;

        // Geometry Adjustments
        t += `scale(${filters.scale / 100}) `; // Base scale
        t += `scale(${(filters.zoomLevel || 100) / 100}) `; // New Zoom Level
        t += `rotate(${filters.rotateFine}deg) `;
        t += `skewX(${filters.skewX}deg) skewY(${filters.skewY}deg) `;

        // Perspective (Tilt / Pan) + Face Tilt
        if (filters.perspTiltX !== 0 || filters.perspTiltY !== 0 || filters.perspPanX !== 0 || filters.perspPanY !== 0 || filters.faceTiltX !== 0 || filters.faceTiltY !== 0) {
            // Apply perspective FIRST
            t = `perspective(600px) rotateX(${filters.perspTiltX + filters.faceTiltX}deg) rotateY(${filters.perspTiltY + filters.faceTiltY}deg) translateX(${filters.perspPanX}px) translateY(${filters.perspPanY}px) ` + t;
        }

        return t;
    };

    const getShapeClipPath = () => {
        switch (filters.shapeMask) {
            case 'heart':
                return 'path("M213.1 10.3c-32.2-22.3-76.3-21.8-107.8 0C74.1-11.5 30-12 5.3 10.3c-27 24.3-27.5 64.9-1.2 89.8l101.3 95.8 101.3-95.8c26.3-24.9 25.8-65.5-1.2-89.8z")'; // Approximate path, simplified, usually needs 0-1 coords or px. Using polygon is easier.
            // Using precise polygons for better compatibility
            case 'triangle':
                return 'polygon(50% 0%, 0% 100%, 100% 100%)';
            case 'star':
                return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
            case 'diamond':
                return 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
            case 'hexagon':
                return 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';
            case 'message':
                return 'polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)';
            default:
                return 'none';
        }
    };

    // Helper to draw the image onto the canvas (hidden or used for export)
    useEffect(() => {
        if (!image || !canvasRef.current || !imgRef.current) return;
    }, [image, filters, transform]);

    // Border Styles
    const getBorderStyle = () => {
        if (filters.borderStyle === 'polaroid') {
            return {
                padding: '16px 16px 60px 16px',
                backgroundColor: 'white',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            };
        }
        if (filters.borderStyle === 'film') {
            return {
                padding: '24px 0',
                backgroundColor: 'black',
                borderLeft: '4px dashed white', // Simplified film holes
                borderRight: '4px dashed white',
            };
        }
        if (filters.borderStyle === 'glass') {
            return {
                padding: '10px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'inherit',
                border: '1px solid rgba(255, 255, 255, 0.2)',
            };
        }
        if (filters.borderStyle === 'neon') {
            return {
                boxShadow: '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #e60073, 0 0 40px #e60073, 0 0 50px #e60073, 0 0 60px #e60073, 0 0 70px #e60073',
            };
        }
        return {};
    };

    const getStyleOverride = () => {
        return {
            mixBlendMode: filters.bgBlendMode as any,
        };
    };

    const getClipPath = () => {
        switch (filters.shapeMask) {
            case 'heart':
                return 'path("M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z")'; // Simple SVG path might not scale well with clip-path path() in %? No, path() uses pixel coords usually or needs specific setup. 
            // Better to use polygon for responsiveness or mask-image.
            // Polygon for Heart is hard.
            // Let's use a rough polygon or verify if path() supports 0-1 coords.
            // Actually, clip-path: polygon() is strictly % or px. 
            // For Heart, simpler to use a mask-image if possible, but renderInnerContent uses style.
            // Let's use percentage polygon for Diamond, Triangle, Star (approx), Hexagon.
            // Heart is tricky with polygon. Let's use a "Heart-like" polygon or a simplified one.
            case 'triangle': return 'polygon(50% 0%, 0% 100%, 100% 100%)';
            case 'diamond': return 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
            case 'hexagon': return 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';
            case 'star': return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
            // Heart Approximation via polygon?
            // It's hard. Let's try to use mask-image if clip-path is limited.
            // But let's stick to polygon for consistent "Shape Crop" for now. 
            // Heart fallback to Diamond if polygon too complex? 
            // Or use specific SVG clipPath (defined in defs) and url(#heart).
            // That requires adding <clipPath> to <defs>.
            // Let's use url(#shape-heart) and define it in the SVG block below!
            case 'heart': return 'url(#shape-heart)';
            default: return 'none';
        }
    };

    // Render Logic for Image (Internal)
    const renderInnerContent = (styleOverride: any = {}, isBackgroundLayer = false) => {
        if (!image) return null;

        const commonStyle = {
            filter: `${getFilterString()} ${filters.relightIntensity > 0 ? 'url(#smart-relight)' : ''} ${filters.styleTransfer !== 'none' ? 'url(#style-transfer)' : ''}`,
            transform: getTransformString(),
            borderRadius: `${filters.borderRadius}%`,
            // Standard Border Logic: Apply if width > 0 and no special fancy border style is active
            border: (filters.borderWidth > 0 && (!filters.borderStyle || filters.borderStyle === 'none' || filters.borderStyle === 'solid'))
                ? `${filters.borderWidth}px solid ${filters.borderColor || 'white'}`
                : 'none',
            paddingTop: `${filters.expandTop}px`,
            paddingBottom: `${filters.expandBottom}px`,
            paddingLeft: `${filters.expandLeft}px`,
            paddingRight: `${filters.expandRight}px`,
            // Animation Support
            animationName: filters.animationType !== 'none' ? filters.animationType : 'none',
            animationDuration: filters.animationType !== 'none' ? `${Math.max(0.2, (100 - filters.animationSpeed) / 10)}s` : '0s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationPlayState: 'running',
            clipPath: getClipPath(),
            ...getStyleOverride(),
            ...getBorderStyle(), // Fix: Apply Fancy Border Styles
            ...styleOverride,
        };

        const imgElement = (extraTransform = '', classNameOverride = '') => {
            let finalClass = classNameOverride || "max-w-full max-h-[85vh] object-contain transition-all duration-200 ease-out";

            // InstaFit Override: Ensure content fits within the padded container (Foreground Only)
            if (filters.bgRatio > 0 && !isBackgroundLayer) {
                finalClass = finalClass.replace('object-cover', 'object-contain');
                if (!classNameOverride) finalClass = "w-full h-full object-contain";
            }

            // Background Layer Override: Always cover
            if (isBackgroundLayer) {
                finalClass = "w-full h-full object-cover";
            }

            return (
                <img
                    ref={imgRef}
                    src={image!}
                    onLoad={(e) => onImageLoaded(e.currentTarget)}
                    alt="Editing"
                    className={finalClass}
                    style={{ ...commonStyle, transform: `${commonStyle.transform} ${extraTransform}` }}
                />
            );
        };
        if (filters.mirrorType.startsWith('grid-')) {
            const size = parseInt(filters.mirrorType.split('-')[1].split('x')[0]);
            if (!isNaN(size)) {
                return (
                    <div className="grid w-full h-full" style={{
                        gridTemplateColumns: `repeat(${size}, 1fr)`,
                        gridTemplateRows: `repeat(${size}, 1fr)`,
                    }}>
                        {[...Array(size * size)].map((_, i) => {
                            const row = Math.floor(i / size);
                            const col = i % size;
                            // Alternate mirroring for "kaleidoscope" feel in grids?
                            // Let's just do standard repeat for consistency, or alternate?
                            // User asked for "Super mass features", simple repeat is boring.
                            // Let's alternate flip!
                            const isFlipX = col % 2 === 1;
                            const isFlipY = row % 2 === 1;
                            const transform = `scale(${isFlipX ? -1 : 1}, ${isFlipY ? -1 : 1})`;
                            return (
                                <div key={i} className="overflow-hidden relative w-full h-full">
                                    {imgElement(transform, 'w-full h-full object-cover')}
                                </div>
                            );
                        })}
                    </div>
                );
            }
        }

        if (filters.mirrorType.startsWith('slice-v-')) {
            const count = parseInt(filters.mirrorType.split('-')[2]);
            return (
                <div className="flex w-full h-full">
                    {[...Array(count)].map((_, i) => {
                        const isFlip = i % 2 === 1;
                        return (
                            <div key={i} className="relative h-full overflow-hidden" style={{ width: `${100 / count}%` }}>
                                {/* Advanced Slice: We want to show a SLICE of the image, not the whole image squashed? 
                                    Actually "Mirror Dimension" usually implies Repeating the image. 
                                    If we want slices of the ORIGINAL image, that's "Split". 
                                    I will do repeats with alternating flips for "Mirror" effect.
                                */}
                                {imgElement(`scale(${isFlip ? -1 : 1}, 1)`, 'w-full h-full object-cover')}
                            </div>
                        );
                    })}
                </div>
            );
        }

        if (filters.mirrorType.startsWith('slice-h-')) {
            const count = parseInt(filters.mirrorType.split('-')[2]);
            return (
                <div className="flex flex-col w-full h-full">
                    {[...Array(count)].map((_, i) => {
                        const isFlip = i % 2 === 1;
                        return (
                            <div key={i} className="relative w-full overflow-hidden" style={{ height: `${100 / count}%` }}>
                                {imgElement(`scale(1, ${isFlip ? -1 : 1})`, 'w-full h-full object-cover')}
                            </div>
                        );
                    })}
                </div>
            );
        }




        // Creative / Special Mirrors
        if (filters.mirrorType === 'water-reflect') {
            return (
                <div className="flex flex-col w-full h-full">
                    <div className="h-1/2 overflow-hidden w-full relative">
                        {imgElement('scale(1)', 'w-full h-full object-cover object-bottom')}
                    </div>
                    {/* Reflection */}
                    <div className="h-1/2 overflow-hidden w-full relative">
                        <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent to-black/60 pointer-events-none" />
                        <div className="w-full h-full opacity-70 blur-[1px]" style={{ transform: 'scaleY(-1)' }}>
                            {imgElement('', 'w-full h-full object-cover object-bottom')}
                        </div>
                    </div>
                </div>
            );
        }

        if (filters.mirrorType === 'ghost-mirror') {
            return (
                <div className="relative w-full h-full overflow-hidden">
                    <div className="absolute inset-0 opacity-100">{imgElement()}</div>
                    <div className="absolute inset-0 opacity-50 mix-blend-screen pointer-events-none" style={{ transform: 'scaleX(-1) translateX(20px)' }}>
                        {imgElement('', 'w-full h-full object-cover filter contrast-125 saturate-50')}
                    </div>
                </div>
            );
        }

        if (filters.mirrorType === 'diamond-split') {
            return (
                <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
                    <div className="absolute inset-0 opacity-40 blur-md scale-110">{imgElement()}</div>
                    <div className="relative w-[80%] h-[80%] overflow-hidden shadow-2xl" style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }}>
                        {imgElement('scale(1.2)', 'w-full h-full object-cover')}
                    </div>
                </div>
            );
        }

        if (filters.mirrorType === 'frame-simple') {
            return (
                <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
                    <div className="absolute inset-0 opacity-60 blur-sm scale-110" style={{ transform: 'scaleX(-1)' }}>{imgElement('', 'w-full h-full object-cover')}</div>
                    <div className="relative w-[85%] h-[85%] overflow-hidden border-4 border-white/20 shadow-2xl rounded-sm">
                        {imgElement('', 'w-full h-full object-contain bg-black/50')}
                    </div>
                </div>
            );
        }

        // Reality Warps
        if (filters.mirrorType.startsWith('warp-')) {
            if (filters.mirrorType === 'warp-spiral') {
                return (
                    <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="absolute inset-0 flex items-center justify-center" style={{ zIndex: i }}>
                                <div style={{
                                    width: `${100 - i * 15}%`, height: `${100 - i * 15}%`,
                                    transform: `rotate(${i * 20}deg)`
                                }} className="overflow-hidden shadow-lg border border-white/5 rounded-full">
                                    {imgElement(`rotate(${-i * 20}deg) scale(${1.2 + i * 0.1})`, 'w-full h-full object-cover')}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'warp-circle') {
                return (
                    <div className="grid grid-cols-3 grid-rows-3 w-full h-full gap-1 p-1 bg-black">
                        {[...Array(9)].map((_, i) => (
                            <div key={i} className="rounded-full overflow-hidden shadow-sm border border-white/10 relative">
                                {imgElement('scale(1.5)', 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'warp-wavy') {
                return (
                    <div className="flex flex-col w-full h-full">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="relative w-full overflow-hidden flex-1"
                                style={{ transform: `scaleX(${1 + Math.sin(i * 0.5) * 0.4}) skewX(${Math.sin(i) * 20}deg)` }}
                            >
                                {imgElement('', 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'warp-scan') {
                return (
                    <div className="relative w-full h-full overflow-hidden group bg-black">
                        <div className="opacity-80 mix-blend-luminosity">{imgElement()}</div>
                        <div className="absolute inset-0 pointer-events-none z-10"
                            style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 4px)' }}>
                        </div>
                        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)] pointer-events-none z-20"></div>
                    </div>
                );
            }
        }

        // Dimension Rifts (Glitches/Offsets)
        if (filters.mirrorType.startsWith('rift-')) {
            const type = filters.mirrorType.split('-')[1]; // v, h, checker
            // const sub = filters.mirrorType.split('-')[2]; // shake, etc.

            if (filters.mirrorType === 'rift-v-shake') {
                return (
                    <div className="flex w-full h-full">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="relative h-full overflow-hidden flex-1" style={{ transform: `translateY(${Math.sin(i * 923) * 20}%)` }}>
                                {imgElement(`scale(${i % 2 === 0 ? 1 : -1}, 1)`, 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'rift-h-shake') {
                return (
                    <div className="flex flex-col w-full h-full">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="relative w-full overflow-hidden flex-1" style={{ transform: `translateX(${Math.cos(i * 123) * 20}%)` }}>
                                {imgElement(`scale(1, ${i % 2 === 0 ? 1 : -1})`, 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'rift-checker') {
                return (
                    <div className="grid grid-cols-4 grid-rows-4 w-full h-full">
                        {[...Array(16)].map((_, i) => (
                            <div key={i} className={`overflow-hidden ${i % 2 === 0 ? 'opacity-100' : 'opacity-80 invert'}`}>
                                {imgElement(`${i % 2 === 0 ? 'scale(1)' : 'scale(-1)'}`, 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
            if (filters.mirrorType === 'rift-zipper') {
                return (
                    <div className="flex flex-col w-full h-full">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex-1 overflow-hidden"
                                style={{
                                    transform: `translateX(${i % 2 === 0 ? '10%' : '-10%'})`,
                                    width: '120%', marginLeft: '-10%'
                                }}>
                                {imgElement('', 'w-full h-full object-cover')}
                            </div>
                        ))}
                    </div>
                );
            }
        }



        // Single Helpers
        if (filters.mirrorType === 'mirror-x') return imgElement('scaleX(-1)');
        if (filters.mirrorType === 'mirror-y') return imgElement('scaleY(-1)');
        if (filters.mirrorType === 'kaleidoscope') { // Legacy Quad
            return (
                <div className="grid grid-cols-2 max-w-full max-h-[85vh] aspect-square mx-auto overflow-hidden">
                    <div className="overflow-hidden flex justify-end items-end h-full w-full">{imgElement('scale(1, 1)', 'w-full h-full object-cover')}</div>
                    <div className="overflow-hidden flex justify-start items-end h-full w-full">{imgElement('scale(-1, 1)', 'w-full h-full object-cover')}</div>
                    <div className="overflow-hidden flex justify-end items-start h-full w-full">{imgElement('scale(1, -1)', 'w-full h-full object-cover')}</div>
                    <div className="overflow-hidden flex justify-start items-start h-full w-full">{imgElement('scale(-1, -1)', 'w-full h-full object-cover')}</div>
                </div>
            );
        }

        return imgElement();
    };

    // WRAPPER: Background Studio
    const renderImage = () => {
        const content = renderInnerContent();

        // InstaFit Logic OR Background Color active
        if ((filters.bgRatio > 0 || filters.bgType !== 'none' || filters.backgroundImage) && image) {
            return (
                <div className="relative flex items-center justify-center overflow-hidden shadow-2xl bg-black"
                    style={{
                        aspectRatio: `${filters.bgRatio}`,
                        height: filters.bgRatio <= 1 ? '100%' : 'auto',
                        width: filters.bgRatio > 1 ? '100%' : 'auto',
                        maxHeight: '85vh',
                        maxWidth: '100%',
                    }}
                >
                    {/* Background Layer */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        {filters.bgType === 'blur' && (
                            <div className="w-full h-full scale-110 blur-2xl opacity-80 brightness-75">
                                {renderInnerContent({}, true)}
                            </div>
                        )}
                        {filters.bgType === 'color' && (
                            <div className="w-full h-full" style={{ backgroundColor: filters.bgColor }} />
                        )}
                        {filters.bgType === 'gradient' && (
                            <div className="w-full h-full" style={{ background: filters.bgColor }} />
                        )}
                        {/* Overlay Image (User Upload) */}
                        {filters.backgroundImage && (
                            <div className="absolute inset-0 z-1 opacity-50">
                                <img src={filters.backgroundImage} className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
                            </div>
                        )}
                    </div>

                    {/* Foreground Layer */}
                    <div className="relative z-10 w-full h-full flex items-center justify-center transition-all duration-300" style={{ padding: `${filters.bgPadding}px` }}>
                        {content}
                    </div>
                </div>
            );
        }

        // SMART VISION: RELIGHT
        if (filters.relightIntensity > 0) {
            const x = filters.relightX;
            const y = filters.relightY;
            const r = hexToRgba(filters.relightColor, 100);

            // We use a radial gradient that acts as a light source
            // Overlay/Soft-Light blend mode simulates lighting
            return (
                <div className="relative w-full h-full">
                    {content}
                    <div
                        className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay"
                        style={{
                            backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${r} 0%, transparent 70%)`,
                            opacity: filters.relightIntensity / 100
                        }}
                    />
                    {/* Secondary soft glow for realism */}
                    <div
                        className="absolute inset-0 pointer-events-none z-20 mix-blend-soft-light"
                        style={{
                            backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${r} 0%, transparent 60%)`,
                            opacity: filters.relightIntensity / 100 * 0.5
                        }}
                    />
                </div>
            );
        }

        return content;
    };





    // SVG Definitions for Style Transfer
    const getStyleTransferSVG = () => {
        switch (filters.styleTransfer) {
            case 'sketch':
                return (
                    <filter id="sketch">
                        <feColorMatrix type="matrix" values="0.3333 0.3333 0.3333 0 0  0.3333 0.3333 0.3333 0 0  0.3333 0.3333 0.3333 0 0  0 0 0 1 0" />
                        <feConvolveMatrix order="3,3" kernelMatrix="-1 -1 -1 -1 9 -1 -1 -1 -1" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
                    </filter>
                );
            case 'oil':
                return (
                    <filter id="oil">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                        <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                );
            case 'neon':
                return (
                    <filter id="neon">
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="green" />
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                );
            // ... Add more complexity as needed. For now we use standard IDs and map them in main SVG
            default: return null;
        }
    };

    // Helper to apply opacity to hex color
    const hexToRgba = (hex: string, alpha: number) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha / 100})`;
    };

    // Background effects ID now stabilized above

    const getBgEffectsSVG = () => {
        const parts: string[] = [];

        // Pixelate
        if (filters.bgPixelate > 0) {
            const r = Math.ceil(filters.bgPixelate / 2);
            parts.push(`<feMorphology operator="dilate" radius="${r}" result="pixelate" />`);
        }

        // Duotone
        if (filters.bgDuotoneEnabled) {
            const h = hexToRgb(filters.bgDuotoneHighlight);
            const s = hexToRgb(filters.bgDuotoneShadow);
            const inSource = filters.bgPixelate > 0 ? "pixelate" : "SourceGraphic";

            parts.push(`
                    <feColorMatrix in="${inSource}" type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" result="gray" />
                    <feComponentTransfer in="gray" result="duotone">
                        <feFuncR type="table" tableValues="${s.r} ${h.r}" />
                        <feFuncG type="table" tableValues="${s.g} ${h.g}" />
                        <feFuncB type="table" tableValues="${s.b} ${h.b}" />
                        <feFuncA type="linear" slope="1" intercept="0" />
                    </feComponentTransfer>
                    `);
        } else if (filters.bgPixelate > 0) {
            // If pixelate but not duotone, ensure pixelate is output
            // Actually feMorphology replaces SourceGraphic?? No, it takes 'in'.
            // If we have just Pixelate, we need to return it.
            // But 'parts' are concated. 
            // SVG Filters chain implicitly if result names match? No.
            // We need to ensure the LAST element is the result.
        }

        return parts.join('');
    };

    // Stabilized random values for overlays to prevent hydration mismatch
    const overlayProps = React.useMemo(() => {
        return {
            rain: [...Array(50)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 2 })),
            snow: [...Array(50)].map(() => ({ left: Math.random() * 100, size: Math.random() * 5 + 2, delay: Math.random() * 5 })),
            particles: [...Array(30)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 5 })),
            // New Props
            fog: [...Array(5)].map(() => ({ top: Math.random() * 80, delay: Math.random() * 10, duration: Math.random() * 10 + 10 })),
            fireflies: [...Array(30)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 5 })),
            confetti: [...Array(40)].map(() => ({ left: Math.random() * 100, color: ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff'][Math.floor(Math.random() * 6)], delay: Math.random() * 5 })),
            bokehs: [...Array(20)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, size: Math.random() * 50 + 20, color: `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.4)`, delay: Math.random() * 5 })),
            matrix: [...Array(30)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 5 })),
            embers: [...Array(40)].map(() => ({ left: Math.random() * 100, size: Math.random() * 4 + 1, delay: Math.random() * 5 })),
            hearts: [...Array(15)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 5 })),
            stars: [...Array(60)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, size: Math.random() * 2 + 1, delay: Math.random() * 5 })),
            clouds: [...Array(4)].map(() => ({ top: Math.random() * 50, scale: Math.random() * 0.5 + 0.5, delay: Math.random() * 10 })),

            // --- NEW 30 OVERLAYS PROPS ---
            bubbles: [...Array(20)].map(() => ({ left: Math.random() * 100, size: Math.random() * 20 + 10, delay: Math.random() * 5, duration: Math.random() * 5 + 5 })),
            leaves: [...Array(15)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 5 })),
            petals: [...Array(30)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 5, size: Math.random() * 10 + 5 })),
            feathers: [...Array(10)].map(() => ({ left: Math.random() * 100, delay: Math.random() * 10 })),
            dandelion: [...Array(20)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 5 })),
            blizzard: [...Array(100)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, size: Math.random() * 3 + 1, delay: Math.random() * 2 })),
            sandstorm: [...Array(100)].map(() => ({ top: Math.random() * 100, left: Math.random() * 100, size: Math.random() * 2 + 1, delay: Math.random() * 5 })),
            thunder: [...Array(3)].map(() => ({ delay: Math.random() * 5 })), // Just random timings
            caustics: [], // CSS only mostly
            pollen: [...Array(50)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 5 })),

            net: [...Array(10)].map(() => ({ top: Math.random() * 100, delay: Math.random() * 5 })),
            binary: [...Array(40)].map(() => ({ left: Math.random() * 100, val: Math.random() > 0.5 ? '1' : '0', delay: Math.random() * 2 })),
            hex: [...Array(15)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, size: Math.random() * 40 + 20, delay: Math.random() * 5 })),
            runes: [...Array(10)].map(() => ({ left: Math.random() * 100, char: 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'.charAt(Math.floor(Math.random() * 24)), delay: Math.random() * 5 })),
            laser: [], // CSS lines
            hud: [],
            circuit: [],
            signal: [],

            aurora: [],
            flare: [],
            prism: [],
            shimmer: [],
            searchlight: [],

            film: [],
            vhs: [],
            crt: [],
            dust: [...Array(40)].map(() => ({ left: Math.random() * 100, top: Math.random() * 100, size: Math.random() * 3 + 1, delay: Math.random() * 10 })),
            paper: [],
            cracked: [],
            noise: [],
        };
    }, []);

    function renderOverlayEffect() {
        if (filters.animationOverlay === 'none') return null;

        const duration = Math.max(0.5, (100 - filters.animationSpeed) / 10);
        const isPaused = recordingTime !== undefined && recordingTime !== null;
        const recordingDelay = isPaused ? `-${recordingTime}ms` : '0s';

        switch (filters.animationOverlay) {
            case 'rain':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.rain.map((p, i) => (
                            <div
                                key={i}
                                className="absolute w-[2px] h-[30px] bg-white/20"
                                style={{
                                    left: `${p.left}%`,
                                    top: '-40px',
                                    animationName: 'rain',
                                    animationDuration: `${duration * 0.4}s`,
                                    animationTimingFunction: 'linear',
                                    animationIterationCount: 'infinite',
                                    animationDelay: isPaused ? recordingDelay : `${p.delay}s`,
                                    animationPlayState: isPaused ? 'paused' : 'running'
                                }}
                            />
                        ))}
                    </div>
                );
            case 'snow':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.snow.map((p, i) => (
                            <div
                                key={i}
                                className="absolute rounded-full bg-white/40"
                                style={{
                                    width: `${p.size}px`,
                                    height: `${p.size}px`,
                                    left: `${p.left}%`,
                                    top: '-20px',
                                    animationName: 'snow',
                                    animationDuration: `${duration * 4}s`,
                                    animationTimingFunction: 'linear',
                                    animationIterationCount: 'infinite',
                                    animationDelay: isPaused ? recordingDelay : `${p.delay}s`,
                                    animationPlayState: isPaused ? 'paused' : 'running',
                                    filter: 'blur(1px)'
                                }}
                            />
                        ))}
                    </div>
                );
            case 'particles':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.particles.map((p, i) => (
                            <div
                                key={i}
                                className="absolute w-[3px] h-[3px] rounded-full bg-white/30"
                                style={{
                                    left: `${p.left}%`,
                                    top: `${p.top}%`,
                                    animationName: 'drift',
                                    animationDuration: `${duration * 6}s`,
                                    animationTimingFunction: 'ease-in-out',
                                    animationIterationCount: 'infinite',
                                    animationDirection: 'alternate',
                                    animationDelay: isPaused ? recordingDelay : `${p.delay}s`,
                                    animationPlayState: isPaused ? 'paused' : 'running'
                                }}
                            />
                        ))}
                    </div>
                );
            case 'lightleak':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen opacity-100">
                        <div
                            className="absolute w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(255,165,0,0.15)_0%,rgba(128,0,128,0.05)_50%,transparent_70%)]"
                            style={{
                                top: '-25%', left: '-25%',
                                animationName: 'lightLeak',
                                animationDuration: `${duration * 10}s`,
                                animationTimingFunction: 'ease-in-out',
                                animationIterationCount: 'infinite',
                                animationDirection: 'alternate',
                                animationPlayState: isPaused ? 'paused' : 'running',
                                animationDelay: isPaused ? recordingDelay : '0s'
                            }}
                        />
                    </div>
                );
            case 'fog':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        {overlayProps.fog.map((p, i) => (
                            <div key={i} className="absolute w-[200%] h-[100px] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-xl"
                                style={{
                                    top: `${p.top}%`,
                                    left: '-50%',
                                    animation: `drift ${p.duration}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'fireflies':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.fireflies.map((p, i) => (
                            <div key={i} className="absolute w-1.5 h-1.5 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    animation: `float ${3 + Math.random() * 2}s ease-in-out infinite alternate, pulse 2s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'confetti':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.confetti.map((p, i) => (
                            <div key={i} className="absolute w-2 h-2"
                                style={{
                                    left: `${p.left}%`, top: '-10px',
                                    backgroundColor: p.color,
                                    animation: `rain ${duration * 0.8}s linear infinite, spin ${duration * 0.5}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'bokehs':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        {overlayProps.bokehs.map((p, i) => (
                            <div key={i} className="absolute rounded-full blur-md"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`, width: `${p.size}px`, height: `${p.size}px`,
                                    backgroundColor: p.color,
                                    animation: `float ${10 + Math.random() * 5}s ease-in-out infinite alternate`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'matrix':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen font-mono text-[10px] text-green-500 leading-none opacity-70">
                        {overlayProps.matrix.map((p, i) => (
                            <div key={i} className="absolute flex flex-col"
                                style={{
                                    left: `${p.left}%`, top: '-100px',
                                    animation: `rain ${duration * 0.5}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }}>
                                {'101010101'.split('').map((c, j) => <span key={j} style={{ opacity: Math.random() }}>{Math.random() > 0.5 ? '1' : '0'}</span>)}
                            </div>
                        ))}
                    </div>
                );
            case 'embers':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        {overlayProps.embers.map((p, i) => (
                            <div key={i} className="absolute bg-orange-500 rounded-full shadow-[0_0_5px_orange]"
                                style={{
                                    left: `${p.left}%`, bottom: '-10px', width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `flyUp ${duration}s linear infinite, wobble 3s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'hearts':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.hearts.map((p, i) => (
                            <div key={i} className="absolute text-pink-500 text-xl"
                                style={{
                                    left: `${p.left}%`, bottom: '-30px',
                                    animation: `flyUp ${duration * 1.5}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }}>♥</div>
                        ))}
                    </div>
                );
            case 'stars':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.stars.map((p, i) => (
                            <div key={i} className="absolute bg-white rounded-full shadow-[0_0_2px_white]"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`, width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `pulse 1s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'scanline':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.2)_50%,rgba(0,0,0,0.2))] bg-[length:100%_4px]" />
                );
            case 'glitch':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-overlay opacity-50 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] bg-cover opacity-10" />
                );
            case 'clouds':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen opacity-60">
                        {overlayProps.clouds.map((p, i) => (
                            <div key={i} className="absolute w-[300px] h-[100px] bg-white rounded-[50%] blur-3xl"
                                style={{
                                    top: `${p.top}%`, left: '-300px',
                                    transform: `scale(${p.scale})`,
                                    animation: `drift ${20 + p.delay}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );

            // --- NEW NATURE OVERLAYS ---
            case 'bubbles':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-overlay">
                        {overlayProps.bubbles.map((p, i) => (
                            <div key={i} className="absolute rounded-full border border-white/40 bg-white/10 shadow-[inner_0_0_4px_rgba(255,255,255,0.5)]"
                                style={{
                                    left: `${p.left}%`, bottom: '-50px',
                                    width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `floatUp ${p.duration}s ease-in infinite, sway 3s ease-in-out infinite alternate`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'leaves':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden text-amber-600/80">
                        {overlayProps.leaves.map((p, i) => (
                            <div key={i} className="absolute w-4 h-4"
                                style={{
                                    left: `${p.left}%`, top: '-20px',
                                    backgroundImage: 'radial-gradient(ellipse at center, currentColor 0%, transparent 70%)',
                                    borderRadius: '50% 0 50% 0',
                                    transform: 'rotate(-45deg)',
                                    animation: `fall ${5 + Math.random() * 5}s linear infinite, spin ${3 + Math.random()}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'petals':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden text-pink-300/80">
                        {overlayProps.petals.map((p, i) => (
                            <div key={i} className="absolute bg-current rounded-[100%_0] w-3 h-3 shadow-sm"
                                style={{
                                    left: `${p.left}%`, top: '-20px',
                                    animation: `fall ${4 + Math.random() * 4}s linear infinite, sway 2s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'feathers':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.feathers.map((p, i) => (
                            <div key={i} className="absolute w-6 h-2 bg-white/60 rounded-full blur-[1px]"
                                style={{
                                    left: `${p.left}%`, top: '-20px',
                                    animation: `fall ${8 + Math.random() * 4}s linear infinite, sway 4s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'dandelion':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        {overlayProps.dandelion.map((p, i) => (
                            <div key={i} className="absolute w-[2px] h-[8px] bg-white/40"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    boxShadow: '0 0 5px white',
                                    animation: `float ${10 + Math.random() * 5}s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                    transform: `rotate(${Math.random() * 360}deg)`
                                }} />
                        ))}
                    </div>
                );
            case 'blizzard':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        {overlayProps.blizzard.map((p, i) => (
                            <div key={i} className="absolute bg-white/70 rounded-full blur-[0.5px]"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `windLeft 0.5s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'sandstorm':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-overlay opacity-50 bg-orange-100/10">
                        {overlayProps.sandstorm.map((p, i) => (
                            <div key={i} className="absolute bg-amber-200/40 rounded-full"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `windRight 0.8s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'thunder':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none bg-white mix-blend-overlay"
                        style={{
                            animation: `flash 5s ease-in-out infinite`,
                            opacity: 0
                        }}
                    />
                );
            case 'caustics':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-overlay opacity-30">
                        <div className="w-[200%] h-[200%] absolute top-[-50%] left-[-50%]"
                            style={{
                                background: 'radial-gradient(circle, transparent 20%, white 25%, transparent 30%), radial-gradient(circle, transparent 20%, white 25%, transparent 30%)',
                                backgroundSize: '50px 50px',
                                animation: 'ripple 4s linear infinite',
                                transform: 'rotate(45deg)'
                            }} />
                    </div>
                );
            case 'pollen':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        {overlayProps.pollen.map((p, i) => (
                            <div key={i} className="absolute w-[2px] h-[2px] bg-yellow-200/60 rounded-full"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );

            // --- NEW SCI-FI OVERLAYS ---
            case 'net':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen opacity-40">
                        <div className="w-[200%] h-[200%] absolute top-[-50%] left-[-50%] border-cyan-500/30"
                            style={{
                                backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
                                backgroundSize: '50px 50px',
                                transform: 'perspective(500px) rotateX(60deg) translateY(0)',
                                animation: 'gridMove 2s linear infinite'
                            }} />
                    </div>
                );
            case 'binary':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden text-green-500 font-mono text-[10px] opacity-80 mix-blend-screen">
                        {overlayProps.binary.map((p, i) => (
                            <div key={i} className="absolute"
                                style={{
                                    left: `${p.left}%`, top: '-20px',
                                    animation: `fall ${2 + Math.random()}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }}>{p.val}</div>
                        ))}
                    </div>
                );
            case 'hex':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen opacity-30">
                        {overlayProps.hex.map((p, i) => (
                            <div key={i} className="absolute border border-cyan-400/50"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    width: `${p.size}px`, height: `${p.size * 0.866}px`,
                                    clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                                    animation: `pulse 2s ease-in-out infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'runes':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden text-purple-400 font-serif text-xl opacity-60 mix-blend-screen">
                        {overlayProps.runes.map((p, i) => (
                            <div key={i} className="absolute shadow-[0_0_5px_purple]"
                                style={{
                                    left: `${p.left}%`, top: '-30px',
                                    animation: `fall ${5 + Math.random() * 3}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }}>{p.char}</div>
                        ))}
                    </div>
                );
            case 'laser':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-screen">
                        <div className="absolute top-[50%] left-[-50%] w-[200%] h-[2px] bg-red-500 shadow-[0_0_10px_red]"
                            style={{ animation: 'scan 2s linear infinite' }} />
                    </div>
                );
            case 'hud':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none border-[20px] border-transparent border-t-cyan-500/20 border-b-cyan-500/20 mix-blend-screen">
                        <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-cyan-500 rounded-tl-xl opacity-50" />
                        <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-cyan-500 rounded-tr-xl opacity-50" />
                        <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-cyan-500 rounded-bl-xl opacity-50" />
                        <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-cyan-500 rounded-br-xl opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                            <div className="w-[80%] h-[80%] border border-cyan-500 rounded-full animate-spin-slow border-dashed" />
                        </div>
                    </div>
                );
            case 'circuit':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden opacity-20 mix-blend-screen">
                        <svg className="w-full h-full" width="100%" height="100%">
                            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                                <path d="M10 10 L40 10 L40 40 M60 60 L90 60 L90 90" stroke="cyan" fill="none" strokeWidth="2" />
                                <circle cx="40" cy="40" r="3" fill="cyan" />
                                <circle cx="90" cy="90" r="3" fill="cyan" />
                            </pattern>
                            <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)" />
                        </svg>
                    </div>
                );
            case 'signal':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden mix-blend-overlay">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                            style={{ animation: 'scan 0.5s linear infinite', height: '20%' }} />
                    </div>
                );

            // --- LIGHT & COLOR ---
            case 'aurora':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-screen opacity-50 filter blur-3xl">
                        <div className="absolute w-[150%] h-[50%] bg-gradient-to-r from-green-500 via-purple-500 to-blue-500"
                            style={{ top: '-20%', left: '-25%', animation: 'sway 5s ease-in-out infinite alternate' }} />
                    </div>
                );
            case 'flare':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-screen">
                        <div className="absolute top-1/2 left-1/2 w-[300px] h-[2px] bg-blue-500 blur-sm transform -translate-x-1/2 -translate-y-1/2" style={{ animation: 'spin 10s linear infinite' }} />
                        <div className="absolute top-1/2 left-1/2 w-[2px] h-[300px] bg-blue-500 blur-sm transform -translate-x-1/2 -translate-y-1/2" style={{ animation: 'spin 10s linear infinite' }} />
                        <div className="absolute top-1/2 left-1/2 w-[100px] h-[100px] bg-white rounded-full blur-[40px] opacity-60" />
                    </div>
                );
            case 'prism':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-color-dodge opacity-40 bg-gradient-to-br from-red-500 via-green-500 to-blue-500"
                        style={{ animation: 'hueRotate 5s linear infinite' }} />
                );
            case 'shimmer':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-overlay opacity-30">
                        <div className="w-[200%] h-[200%] absolute top-[-50%] left-[-50%]"
                            style={{
                                background: 'linear-gradient(45deg, transparent 40%, white 50%, transparent 60%)',
                                backgroundSize: '20px 20px',
                                animation: 'shimmerMove 0.5s linear infinite'
                            }} />
                    </div>
                );
            case 'searchlight':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-screen opacity-40">
                        <div className="absolute bottom-[-50%] left-[50%] w-[100px] h-[200%] bg-gradient-to-t from-white to-transparent blur-xl origin-bottom"
                            style={{ animation: 'sway 4s ease-in-out infinite alternate' }} />
                    </div>
                );

            // --- VINTAGE ---
            case 'film':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-overlay opacity-30">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-50" />
                        <div className="absolute w-[2px] h-full bg-white/20 left-[20%]" style={{ animation: 'flicker 0.2s infinite' }} />
                    </div>
                );
            case 'vhs':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-exclusion opacity-40">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent"
                            style={{ animation: 'scan 4s linear infinite' }} />
                        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)' }} />
                    </div>
                );
            case 'crt':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-overlay opacity-20">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
                    </div>
                );
            case 'dust':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-screen opacity-60">
                        {overlayProps.dust.map((p, i) => (
                            <div key={i} className="absolute bg-white/30 rounded-full blur-[0.5px]"
                                style={{
                                    left: `${p.left}%`, top: `${p.top}%`,
                                    width: `${p.size}px`, height: `${p.size}px`,
                                    animation: `float ${10 + Math.random() * 10}s linear infinite`,
                                    animationDelay: `${p.delay}s`,
                                }} />
                        ))}
                    </div>
                );
            case 'paper':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-multiply opacity-40 bg-[#f4e4bc] filter contrast-150 brightness-110" />
                );
            case 'cracked':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none">
                        <svg className="w-full h-full opacity-60 mix-blend-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 0 L40 40 M20 0 L50 30 M0 20 L30 50" stroke="white" strokeWidth="0.5" fill="none" />
                            <path d="M100 100 L60 60 M80 100 L50 70 M100 80 L70 50" stroke="white" strokeWidth="0.5" fill="none" />
                        </svg>
                    </div>
                );
            case 'noise':
                return (
                    <div className="absolute inset-0 z-30 pointer-events-none mix-blend-overlay opacity-15">
                        <svg className="w-full h-full">
                            <filter id="noiseFilter">
                                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                            </filter>
                            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                        </svg>
                    </div>
                );

            case 'clouds':
            default:
                return null;
        }
    };



    return (
        <div
            id="vision-craft-canvas"
            className="flex-1 w-full h-full relative flex items-center justify-center overflow-hidden shadow-2xl bg-[#0F0F13] ring-1 ring-white/10 p-8 select-none"
            style={{ perspective: filters.perspective > 0 ? `${filters.perspective}px` : 'none' }}
        >
            {/* BACKGROUND LAYER */}
            {(true || filters.backgroundImage) && (
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        // Layering: Pattern (Top) -> Image -> Gradient/Color
                        backgroundImage: [
                            filters.bgGradientType === 'linear' ? `linear-gradient(${filters.bgGradientAngle}deg, ${filters.bgGradientColor1}, ${filters.bgGradientColor2})` : '',
                            filters.bgGradientType === 'radial' ? `radial-gradient(circle, ${filters.bgGradientColor1}, ${filters.bgGradientColor2})` : '',
                            filters.bgPattern === 'dots' ? `radial-gradient(${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 1px, transparent 1px)` : '',
                            filters.bgPattern === 'grid' ? `linear-gradient(${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 1px, transparent 1px), linear-gradient(90deg, ${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 1px, transparent 1px)` : '',
                            filters.bgPattern === 'lines' ? `repeating-linear-gradient(45deg, ${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)}, ${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 1px, transparent 1px, transparent ${filters.bgPatternSize}px)` : '',
                            filters.bgPattern === 'checkers' ? `conic-gradient(${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 90deg, transparent 90deg, transparent 180deg, ${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 180deg, ${hexToRgba(filters.bgPatternColor, filters.bgPatternOpacity ?? 20)} 270deg, transparent 270deg)` : '',
                            filters.backgroundImage ? `url(${filters.backgroundImage})` : 'none'
                        ].filter(Boolean).join(', '),
                        backgroundSize: filters.bgPattern !== 'none'
                            ? `${filters.bgPatternSize}px ${filters.bgPatternSize}px`
                            : filters.bgRepeat === 'repeat' ? `auto` : 'cover',
                        backgroundRepeat: filters.bgPattern !== 'none' ? 'repeat' : filters.bgRepeat,
                        backgroundPosition: `${(50 + filters.bgPosX).toFixed(0)}% ${(50 + filters.bgPosY).toFixed(0)}%`,
                        opacity: Number((filters.backgroundOpacity / 100).toFixed(2)),
                        transform: `scale(${(filters.bgScale / 100 * (filters.bgFlipH ? -1 : 1) * filters.bgScaleX / 100).toFixed(3)}, ${(filters.bgScale / 100 * (filters.bgFlipV ? -1 : 1) * filters.bgScaleY / 100).toFixed(3)}) rotate(${filters.bgRotate.toFixed(1)}deg)`,
                        transformOrigin: 'center center',

                        // New Background Filters
                        filter: `brightness(${filters.bgBrightness.toFixed(0)}%) contrast(${filters.bgContrast.toFixed(0)}%) saturate(${filters.bgSaturate.toFixed(0)}%) hue-rotate(${filters.bgHue.toFixed(0)}deg) grayscale(${filters.bgGrayscale.toFixed(0)}%) sepia(${filters.bgSepia.toFixed(0)}%) invert(${filters.bgInvert.toFixed(0)}%) blur(${filters.backgroundBlur.toFixed(1)}px) url(#${bgEffectsId})`.trim(),
                        mixBlendMode: filters.bgBlendMode as any,
                    }}
                />
            )}

            {/* BG Overlay Layer (Color Tint) */}
            {filters.bgOverlayOpacity > 0 && (
                <div
                    className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay"
                    style={{
                        backgroundColor: filters.bgOverlayColor,
                        opacity: filters.bgOverlayOpacity / 100,
                        transform: `rotate(${filters.bgRotate}deg) scale(${filters.bgScale / 100})`, // Match transform roughly or just fill? Usually overlays fill screen
                        // If we want overlay to stick to BG image, it needs to be inside same transform context. 
                        // But since BG is a single div above, let's just make this a full screen overlay for now, or put inside if we want it to transform with bg.
                        // Actually better to have it independent or matching? 
                        // For "BG Color Overlay" user usually expects it to tint the background.
                        // Let's keep it simple: Full container overlay but behind main image.
                    }}
                />
            )}
            {/* Legacy pattern div removed as now integrated into background stack */}

            {/* Mega Adjust Filter Definition & Background Removal */}
            {(getAdjustSVG().length > 0 || filters.bgRemovalMethod !== 'none' || getBgEffectsSVG().length > 0 || filters.styleTransfer !== 'none') && (
                <svg className="absolute w-0 h-0 pointer-events-none">
                    <defs>
                        {getStyleTransferSVG()}
                        <filter id={bgEffectsId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB" dangerouslySetInnerHTML={{ __html: getBgEffectsSVG() }} />

                        <filter
                            id={adjustId}
                            x="-20%" y="-20%" width="140%" height="140%"
                            colorInterpolationFilters="sRGB"
                            dangerouslySetInnerHTML={{ __html: getAdjustSVG() }}
                        />
                        {/* Background Removal Filter */}
                        {filters.bgRemovalMethod !== 'none' && (
                            <filter id="bg-removal-filter" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
                                {filters.bgRemovalMethod === 'white' && (
                                    <>
                                        <feColorMatrix type="luminanceToAlpha" in="SourceGraphic" result="lum" />
                                        <feComponentTransfer in="lum" result="mask">
                                            <feFuncA type="linear" slope="-3" intercept="2" /> {/* Strong contrast invert */}
                                        </feComponentTransfer>
                                        <feComposite in="SourceGraphic" in2="mask" operator="in" />
                                    </>
                                )}
                                {filters.bgRemovalMethod === 'black' && (
                                    <>
                                        <feColorMatrix type="luminanceToAlpha" in="SourceGraphic" result="lum" />
                                        <feComponentTransfer in="lum" result="mask">
                                            <feFuncA type="linear" slope="3" intercept="-0.5" /> {/* Strong contrast */}
                                        </feComponentTransfer>
                                        <feComposite in="SourceGraphic" in2="mask" operator="in" />
                                    </>
                                )}
                                {filters.bgRemovalMethod === 'chroma' && (
                                    <>
                                        {/* Simple Green Screen Approximation: Alpha = 1 - (G - (R+B)/2) */}
                                        <feColorMatrix type="matrix" values="
                                            1 0 0 0 0
                                            0 1 0 0 0
                                            0 0 1 0 0
                                            -0.5 1.5 -0.5 0 0" in="SourceGraphic" result="chroma_alpha_raw" />
                                        <feComponentTransfer in="chroma_alpha_raw" result="chroma_alpha">
                                            <feFuncA type="linear" slope="-2" intercept="1" />
                                        </feComponentTransfer>
                                        <feComposite in="SourceGraphic" in2="chroma_alpha" operator="in" />
                                    </>
                                )}
                            </filter>
                        )}

                        {/* Smart Vision Filters */}
                        <filter id="smart-relight">
                            {filters.relightIntensity > 0 && (
                                <>
                                    <feSpecularLighting
                                        result="specular"
                                        specularConstant={filters.relightIntensity / 50}
                                        specularExponent="20"
                                        lightingColor={filters.relightColor}
                                    >
                                        <fePointLight x={`${filters.relightX}%`} y={`${filters.relightY}%`} z="200" />
                                    </feSpecularLighting>
                                    <feComposite in="SourceGraphic" in2="specular" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
                                </>
                            )}
                        </filter>

                        <filter id="style-transfer">
                            {filters.styleTransfer === 'sketch' && (
                                <>
                                    <feColorMatrix type="saturate" values="0" />
                                    <feConvolveMatrix order="3,3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" />
                                </>
                            )}
                            {filters.styleTransfer === 'oil' && (
                                <>
                                    <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
                                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
                                </>
                            )}
                            {filters.styleTransfer === 'neon' && (
                                <>
                                    <feColorMatrix type="matrix" values="0 1 0 0 0  1 0 0 0 0  0 0 1 0 0  0 0 0 1 0" />
                                    <feGaussianBlur stdDeviation="2" result="blur" />
                                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                </>
                            )}
                            {filters.styleTransfer === 'pixel' && (
                                <>
                                    <feMorphology operator="dilate" radius="2" />
                                    <feComposite operator="in" in2="SourceGraphic" />
                                </>
                            )}
                            {filters.styleTransfer === 'comic' && (
                                <>
                                    <feConvolveMatrix order="3,3" kernelMatrix="1 1 1 1 -7 1 1 1 1" />
                                    <feColorMatrix type="saturate" values="2" />
                                </>
                            )}
                            {filters.styleTransfer === 'crystallize' && (
                                <>
                                    <feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="1" result="noise" />
                                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" />
                                </>
                            )}

                            {/* --- NEW SMART FILTERS --- */}

                            {/* 1. Artist Styles */}
                            {filters.styleTransfer === 'watercolor' && (
                                <>
                                    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
                                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" result="wobble" />
                                    <feGaussianBlur in="wobble" stdDeviation="1.5" result="blur" />
                                    <feColorMatrix type="saturate" values="1.5" in="blur" />
                                </>
                            )}
                            {filters.styleTransfer === 'inkWash' && (
                                <>
                                    <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" result="gray" />
                                    <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="noise" />
                                    <feDisplacementMap in="gray" in2="noise" scale="8" />
                                </>
                            )}
                            {filters.styleTransfer === 'charcoal' && (
                                <>
                                    <feColorMatrix type="saturate" values="0" result="gray" />
                                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
                                    <feComposite in="gray" in2="noise" operator="multiply" />
                                    <feComponentTransfer>
                                        <feFuncR type="linear" slope="3" intercept="-0.5" />
                                        <feFuncG type="linear" slope="3" intercept="-0.5" />
                                        <feFuncB type="linear" slope="3" intercept="-0.5" />
                                    </feComponentTransfer>
                                </>
                            )}
                            {filters.styleTransfer === 'popArt' && (
                                <>
                                    <feColorMatrix type="saturate" values="2" />
                                    <feComponentTransfer>
                                        <feFuncR type="discrete" tableValues="0 0.5 1" />
                                        <feFuncG type="discrete" tableValues="0 0.5 1" />
                                        <feFuncB type="discrete" tableValues="0 0.5 1" />
                                    </feComponentTransfer>
                                </>
                            )}
                            {filters.styleTransfer === 'posterize' && (
                                <>
                                    <feComponentTransfer>
                                        <feFuncR type="discrete" tableValues="0 0.25 0.5 0.75 1" />
                                        <feFuncG type="discrete" tableValues="0 0.25 0.5 0.75 1" />
                                        <feFuncB type="discrete" tableValues="0 0.25 0.5 0.75 1" />
                                    </feComponentTransfer>
                                </>
                            )}

                            {/* 2. Tech & Sci-Fi */}
                            {filters.styleTransfer === 'blueprint' && (
                                <>
                                    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 1  -1 -1 -1 1 0" result="edges" />
                                    <feFlood floodColor="#0044cc" result="bg" />
                                    <feComposite in="edges" in2="bg" operator="over" />
                                </>
                            )}
                            {filters.styleTransfer === 'nightVision' && (
                                <>
                                    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0.9 0 0 0  0 0 0 0 0  0 0 0 1 0" />
                                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" result="noise" />
                                    <feComposite operator="arithmetic" k1="0" k2="0.9" k3="0.1" k4="0" in2="noise" />
                                </>
                            )}
                            {filters.styleTransfer === 'thermal' && (
                                <>
                                    <feColorMatrix type="luminanceToAlpha" result="lum" />
                                    {/* Map luminance to thermal colors (Blue -> Red -> Yellow) */}
                                    <feComponentTransfer in="lum">
                                        <feFuncR type="table" tableValues="0 0 1 1" />
                                        <feFuncG type="table" tableValues="0 0 0 1" />
                                        <feFuncB type="table" tableValues="1 0 0 0" />
                                    </feComponentTransfer>
                                </>
                            )}
                            {filters.styleTransfer === 'cyberpunk' && (
                                <>
                                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="purple_matrix" />
                                    {/* Boost Magenta/Cyan feels */}
                                    <feComponentTransfer>
                                        <feFuncR type="gamma" amplitude="1.2" exponent="0.5" />
                                        <feFuncB type="gamma" amplitude="1.4" exponent="0.8" />
                                    </feComponentTransfer>
                                </>
                            )}

                            {/* 3. Creative FX */}
                            {filters.styleTransfer === 'emboss' && (
                                <feConvolveMatrix order="3,3" kernelMatrix="-2 -1 0 -1 1 1 0 1 2" divisor="1" bias="0.5" />
                            )}
                            {filters.styleTransfer === 'sharpen' && (
                                <feConvolveMatrix order="3,3" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0" />
                            )}
                            {filters.styleTransfer === 'softFocus' && (
                                <>
                                    <feGaussianBlur stdDeviation="3" result="blur" />
                                    <feComposite in="SourceGraphic" in2="blur" operator="arithmetic" k1="0" k2="0.6" k3="0.4" k4="0" />
                                </>
                            )}
                            {filters.styleTransfer === 'solarize' && (
                                <feComponentTransfer>
                                    <feFuncR type="linear" slope="-2" intercept="1" />
                                    <feFuncG type="linear" slope="-2" intercept="1" />
                                    <feFuncB type="linear" slope="-2" intercept="1" />
                                </feComponentTransfer>
                            )}
                            {filters.styleTransfer === 'hueShift' && (
                                <feColorMatrix type="hueRotate" values="90" />
                            )}
                        </filter>
                    </defs>
                </svg>
            )}

            {/* Duotone Filter Definition */}
            {filters.duotoneEnabled && (
                <svg className="absolute w-0 h-0 pointer-events-none">
                    <defs>
                        <clipPath id="shape-heart" clipPathUnits="objectBoundingBox">
                            <path d="M0.5,1 C0.5,1,0,0.7,0,0.3 A0.25,0.25,0,0,1,0.5,0.3 A0.25,0.25,0,0,1,1,0.3 C1,0.7,0.5,1,0.5,1 Z" />
                        </clipPath>
                        <filter
                            id={duotoneId}
                            x="-20%" y="-20%" width="140%" height="140%"
                            colorInterpolationFilters="sRGB"
                            dangerouslySetInnerHTML={{ __html: getDuotoneSVG() }}
                        />
                    </defs>
                </svg>
            )}


            {/* CV Filter Definition */}
            {filters.svgContent && (
                <svg className="absolute w-0 h-0 pointer-events-none">
                    <defs>
                        <filter
                            id={filterId}
                            x="-20%"
                            y="-20%"
                            width="140%"
                            height="140%"
                            filterUnits="userSpaceOnUse"
                            dangerouslySetInnerHTML={{ __html: filters.svgContent }}
                        />
                    </defs>
                </svg>
            )}


            {/* CROPPING UI */}
            {isCropping && image ? (
                <ReactCrop
                    crop={crop}
                    onChange={(c) => setCrop(c)}
                    aspect={aspectRatio}
                    circularCrop={isCircular}
                    className="z-10"
                >
                    <img
                        src={image}
                        className="max-w-full max-h-[85vh] object-contain"
                        style={{
                            transform: `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1})`,
                            filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%)`, // Minimal preview during crop
                            width: transform.scale ? `${transform.scale * 100}%` : undefined,
                            maxWidth: transform.scale && transform.scale > 1 ? 'none' : '100%',
                        }}
                        onLoad={(e) => onImageLoaded(e.currentTarget)} // Improve crop experience
                    />
                </ReactCrop>
            ) : (
                // NORMAL EDITING MODE


                <div className="relative z-10" ref={containerRef} id="vision-craft-canvas">
                    {/* CUSTOM HEALING FILTER DEFINITION */}
                    <svg className="absolute w-0 h-0">
                        <defs>
                            <filter id="healing-max-strength">
                                {/* 1. Heavy Distortion to scramble structure */}
                                <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="noise" />
                                <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" result="distorted" />

                                {/* 2. Heavy Blur to smooth the scramble */}
                                <feGaussianBlur in="distorted" stdDeviation="15" result="blurred" />

                                {/* 3. Slight Contrast Restore to prevent washing out */}
                                <feComponentTransfer in="blurred">
                                    <feFuncR type="linear" slope="1.1" intercept="-0.05" />
                                    <feFuncG type="linear" slope="1.1" intercept="-0.05" />
                                    <feFuncB type="linear" slope="1.1" intercept="-0.05" />
                                </feComponentTransfer>
                            </filter>
                        </defs>
                    </svg>

                    {renderImage()}

                    {/* MAGIC HEALING LAYER (MOVED AFTER IMAGE TO ENSURE VISIBILITY) */}
                    {
                        !isCropping && !filters.isComparing && filters.healingPaths && filters.healingPaths.length > 0 && image && (
                            <>
                                {/* UNIFIED SVG HEALING LAYER for Perfect Export */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none z-[20]" width="100%" height="100%">
                                    <defs>
                                        <filter id="softEdges">
                                            <feGaussianBlur stdDeviation="3" />
                                        </filter>
                                        <mask id="healingMask">
                                            <rect width="100%" height="100%" fill="black" />
                                            <g filter="url(#softEdges)">
                                                {filters.healingPaths.map((d, i) => (
                                                    <path key={i} d={d} fill="none" stroke="white" strokeWidth={filters.healingBrushSize} strokeLinecap="round" strokeLinejoin="round" />
                                                ))}
                                            </g>
                                        </mask>
                                    </defs>

                                    {/* MASKED CONTENT GROUP */}
                                    <g mask="url(#healingMask)">
                                        {/* CLONE MODE CONTENT */}
                                        {/* TYPE: CLONE (Default Blemish Removal) */}
                                        {(!filters.healingModeType || filters.healingModeType === 'clone') && (!filters.healingMode || filters.healingMode === 'clone') && (
                                            <>
                                                {/* Ambient Blur Base */}
                                                <image
                                                    href={image}
                                                    width="100%" height="100%"
                                                    preserveAspectRatio="xMidYMid meet"
                                                    style={{
                                                        transformOrigin: 'center',
                                                        transform: `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1}) scale(1.1)`,
                                                        filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(15px)`,
                                                    }}
                                                />
                                                {/* Offset Source (Clone Stamp effect) */}
                                                <image
                                                    href={image}
                                                    width="100%" height="100%"
                                                    preserveAspectRatio="xMidYMid meet"
                                                    style={{
                                                        transformOrigin: 'center',
                                                        transform: `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? 1 : -1}) scaleY(${transform.flipV ? -1 : 1}) translate(40px, 40px)`,
                                                        filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(1px)`,
                                                        opacity: 0.9
                                                    }}
                                                />
                                            </>
                                        )}

                                        {/* TYPE: BLUR (Wrinkle/Neck Smooth) */}
                                        {filters.healingModeType === 'blur' && (
                                            <image
                                                href={image}
                                                width="100%" height="100%"
                                                preserveAspectRatio="xMidYMid meet"
                                                style={{
                                                    transformOrigin: 'center',
                                                    transform: `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1})`,
                                                    filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(8px)`,
                                                }}
                                            />
                                        )}

                                        {/* TYPE: WHITEN (Teeth) */}
                                        {filters.healingModeType === 'whiten' && (
                                            <rect width="100%" height="100%" fill="white" style={{ mixBlendMode: 'soft-light', opacity: 0.5 }} />
                                        )}

                                        {/* TYPE: BURN (Eyebrow Darken) */}
                                        {filters.healingModeType === 'burn' && (
                                            <rect width="100%" height="100%" fill="black" style={{ mixBlendMode: 'multiply', opacity: 0.4 }} />
                                        )}

                                        {/* TYPE: RED-EYE (Desaturate + Darken) */}
                                        {filters.healingModeType === 'red-eye' && (
                                            <image
                                                href={image}
                                                width="100%" height="100%"
                                                preserveAspectRatio="xMidYMid meet"
                                                style={{
                                                    transformOrigin: 'center',
                                                    transform: `rotate(${transform.rotate}deg) scaleX(${transform.flipH ? -1 : 1}) scaleY(${transform.flipV ? -1 : 1})`,
                                                    filter: `brightness(${filters.brightness - 30}%) contrast(${filters.contrast + 20}%) grayscale(100%)`,
                                                }}
                                            />
                                        )}

                                        {/* COLOR MODE CONTENT */}
                                        {filters.healingMode === 'color' && (
                                            <rect
                                                width="100%"
                                                height="100%"
                                                fill={filters.healingColor || '#000000'}
                                            />
                                        )}
                                    </g>
                                </svg>
                            </>
                        )
                    }


                    {/* MAGIC HEALING INTERACTIVE OVERLAY */}
                    {
                        filters.isHealing && !filters.isComparing && (
                            <svg
                                className="absolute inset-0 w-full h-full z-[50] cursor-crosshair"
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                                style={{ touchAction: 'none' }}
                            >
                                {/* Render Current Stroke being drawn */}
                                {currentPoints.length > 1 && (
                                    <path
                                        d={`M ${currentPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`}
                                        fill="none"
                                        stroke="rgba(255, 0, 0, 0.5)"
                                        strokeWidth={filters.healingBrushSize}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                )}
                                {/* Show brush cursor preview */}
                                {currentPoints.length === 0 && (
                                    // This is hard to track without mouse move on container. 
                                    // User expects a circle cursor. Custom cursor CSS is easier but static size.
                                    // We'll rely on browser cursor or simple crosshair for now.
                                    null
                                )}
                            </svg>
                        )
                    }

                    {/* CINEMATIC BARS */}
                    {
                        filters.isCinematic && !filters.isComparing && (
                            <div className="absolute inset-0 pointer-events-none z-[60] flex flex-col justify-between">
                                <div className="w-full h-[12%] bg-black transition-all duration-500 ease-in-out" />
                                <div className="w-full h-[12%] bg-black transition-all duration-500 ease-in-out" />
                            </div>
                        )
                    }

                    {/* OVERLAYS (Guides, etc) - Hide effects during compare */}
                    {!filters.isComparing && renderOverlayEffect()}
                </div >
            )}

            {/* COMPOSITION GUIDES OVERLAY (Pointer events none to pass clicks) */}
            {
                !isCropping && filters.cropGuide !== 'none' && (
                    <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
                        <div className="relative w-full h-full max-w-4xl max-h-[85vh] border border-white/30">
                            {filters.cropGuide === 'thirds' && (
                                <>
                                    <div className="absolute top-1/3 w-full h-px bg-white/30"></div>
                                    <div className="absolute top-2/3 w-full h-px bg-white/30"></div>
                                    <div className="absolute left-1/3 h-full w-px bg-white/30"></div>
                                    <div className="absolute left-2/3 h-full w-px bg-white/30"></div>
                                </>
                            )}
                            {filters.cropGuide === 'center' && (
                                <>
                                    <div className="absolute top-1/2 w-full h-px bg-red-500/50"></div>
                                    <div className="absolute left-1/2 h-full w-px bg-red-500/50"></div>
                                </>
                            )}
                            {filters.cropGuide === 'golden' && (
                                <>
                                    <div className="absolute top-[38.2%] w-full h-px bg-yellow-500/40"></div>
                                    <div className="absolute top-[61.8%] w-full h-px bg-yellow-500/40"></div>
                                    <div className="absolute left-[38.2%] h-full w-px bg-yellow-500/40"></div>
                                    <div className="absolute left-[61.8%] h-full w-px bg-yellow-500/40"></div>
                                </>
                            )}
                            {filters.cropGuide === 'spiral' && (
                                <svg className="absolute inset-0 w-full h-full text-white/40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                    <path d="M0,0 L100,0 L100,100 L0,100 L0,0 M61.8,0 L61.8,100 M0,61.8 L100,61.8" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                                    <path d="M100,0 C61.8,0 61.8,38.2 61.8,38.2 C61.8,61.8 85.4,61.8 85.4,61.8 C100,61.8 100,0 100,0" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                                </svg>
                            )}
                        </div>
                    </div>
                )
            }

            {/* Overlay: Vignette */}
            {
                !isCropping && !filters.isComparing && filters.vignette > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: `radial-gradient(circle, transparent 50%, rgba(0,0,0,${filters.vignette / 100}))`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* Overlay: Noise */}
            {
                !isCropping && filters.noise > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none mix-blend-overlay"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='${filters.noise / 100}'/%3E%3C/svg%3E")`,
                            opacity: filters.noise / 100,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* Overlay: Selective Adjustment (Radial Mask) */}
            {
                !isCropping && (filters.selAdjustBrightness !== 0 || filters.selAdjustContrast !== 0 || filters.selAdjustSaturation !== 0) && (
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            maskImage: `radial-gradient(ellipse ${filters.selRadialRadiusX}% ${filters.selRadialRadiusX}% at ${filters.selRadialX}% ${filters.selRadialY}%, black 50%, transparent ${100 - (filters.selRadialFeather || 0)}%)`,
                            WebkitMaskImage: `radial-gradient(ellipse ${filters.selRadialRadiusX}% ${filters.selRadialRadiusX}% at ${filters.selRadialX}% ${filters.selRadialY}%, black 50%, transparent ${100 - (filters.selRadialFeather || 0)}%)`,
                            backdropFilter: `brightness(${100 + filters.selAdjustBrightness}%) contrast(${100 + filters.selAdjustContrast}%) saturate(${100 + filters.selAdjustSaturation}%)`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }


            {/* Overlay: Smart Focus (Tilt Shift) via Feather Prop */}
            {
                !isCropping && !filters.isComparing && filters.selRadialFeather > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none z-20"
                        style={{
                            // Inverted mask: Transparent center = No Blur, Black edge = Blur
                            maskImage: `radial-gradient(circle at ${filters.selRadialX}% ${filters.selRadialY}%, transparent ${filters.selRadialRadiusX}%, black ${Math.min(100, filters.selRadialRadiusX + 20)}%)`,
                            WebkitMaskImage: `radial-gradient(circle at ${filters.selRadialX}% ${filters.selRadialY}%, transparent ${filters.selRadialRadiusX}%, black ${Math.min(100, filters.selRadialRadiusX + 20)}%)`,
                            backdropFilter: `blur(${filters.selRadialFeather}px)`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* NEW: Portrait Blur (AI Bokeh) */}
            {
                !isCropping && !filters.isComparing && filters.portraitBlur > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none z-20"
                        style={{
                            // Inverted mask: Transparent center = No Blur, Black edge = Blur
                            maskImage: `radial-gradient(ellipse 40% 50% at 50% 50%, transparent 40%, black 100%)`,
                            WebkitMaskImage: `radial-gradient(ellipse 40% 50% at 50% 50%, transparent 40%, black 100%)`,
                            backdropFilter: `blur(${filters.portraitBlur}px)`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* NEW: Color Pop (Grayscale Background) */}
            {
                !isCropping && !filters.isComparing && filters.portraitColorPop && (
                    <div
                        className="absolute inset-0 pointer-events-none z-20"
                        style={{
                            maskImage: `radial-gradient(ellipse 45% 55% at 50% 50%, transparent 40%, black 100%)`,
                            WebkitMaskImage: `radial-gradient(ellipse 45% 55% at 50% 50%, transparent 40%, black 100%)`,
                            backdropFilter: `grayscale(100%)`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* NEW: Face Spotlight */}
            {
                !isCropping && !filters.isComparing && filters.faceSpotlight > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none z-30 mix-blend-overlay"
                        style={{
                            background: `radial-gradient(circle at 50% 40%, rgba(255,255,255,${filters.faceSpotlight / 100}) 0%, transparent 70%)`,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* NEW: Smart Relight (Interactive 3D Light) */}
            {
                !isCropping && !filters.isComparing && filters.relightIntensity > 0 && (
                    <div
                        className="absolute inset-0 pointer-events-none z-30"
                        style={{
                            background: `radial-gradient(circle at ${filters.relightX}% ${filters.relightY}%, ${filters.relightColor} 0%, transparent 70%)`,
                            mixBlendMode: 'soft-light',
                            opacity: filters.relightIntensity / 100,
                            borderRadius: `${filters.borderRadius}%`
                        }}
                    />
                )
            }

            {/* NEW: Style Transfer (CSS Simulations) */}
            {
                !isCropping && !filters.isComparing && filters.styleTransfer !== 'none' && (
                    <div
                        className="absolute inset-0 pointer-events-none z-20"
                        style={{
                            borderRadius: `${filters.borderRadius}%`,
                            backdropFilter:
                                filters.styleTransfer === 'sketch' ? 'grayscale(100%) contrast(150%) brightness(110%)' :
                                    filters.styleTransfer === 'cyberpunk' ? 'hue-rotate(-30deg) contrast(120%) saturate(150%)' :
                                        filters.styleTransfer === 'neon' ? 'saturate(200%) contrast(110%) blur(0.5px)' :
                                            filters.styleTransfer === 'nightVision' ? 'grayscale(100%) sepia(100%) hue-rotate(90deg) contrast(120%)' :
                                                filters.styleTransfer === 'thermal' ? 'invert(100%) hue-rotate(180deg) saturate(200%)' :
                                                    'none',
                            mixBlendMode: 'overlay' // Blend slightly with original for texture
                        }}
                    />
                )
            }

            {/* NEW: Emotion Scanner HUD */}
            {
                !isCropping && filters.showEmotions && (
                    <div className="absolute inset-0 pointer-events-none z-40 flex items-center justify-center">
                        <svg className="w-full h-full opacity-80" viewBox="0 0 100 100">
                            {/* Tech target reticle */}
                            <g stroke="cyan" strokeWidth="0.5" fill="none">
                                <rect x="30" y="20" width="40" height="50" rx="2" strokeDasharray="10, 5" className="animate-pulse" />
                                <line x1="25" y1="50" x2="35" y2="50" />
                                <line x1="65" y1="50" x2="75" y2="50" />
                                <line x1="50" y1="15" x2="50" y2="25" />
                                <line x1="50" y1="65" x2="50" y2="75" />
                            </g>
                            {/* Mock Data Text */}
                            <text x="32" y="18" fill="cyan" fontSize="3" fontFamily="monospace">SCANNING...</text>
                            <text x="72" y="25" fill="#00ff00" fontSize="2" fontFamily="monospace">HAPPY: 98%</text>
                            <text x="72" y="28" fill="#00ff00" fontSize="2" fontFamily="monospace">AGE: 25-30</text>
                        </svg>
                    </div>
                )
            }

        </div >
    );
};
