import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { type ImageFilters } from '../EditorCanvas';
import { Wand2, Sliders, Eraser, Move, Crop, Sun, Moon, Zap, Layers, Image as ImageIcon, Sparkles, Droplets, Palette, Film, Paintbrush, Maximize, Square, RectangleVertical, Smartphone, Monitor, Upload, X, Lightbulb, RotateCcw, Trash2, Pipette, Download, RotateCw, Aperture, Smile, Focus, UserSquare2, Target, ScanFace } from 'lucide-react';

interface VisionToolProps {
    filters: ImageFilters;
    updateFilter: (key: string, value: number | string | boolean | null | string[]) => void;
    onSave?: () => void;
    embed?: boolean; // New prop to control layout mode
}

export const VisionBackground = ({ filters, updateFilter, embed = false }: VisionToolProps) => {
    const [activeTab, setActiveTab] = React.useState<'ratio' | 'fill' | 'overlay' | 'library'>('ratio');
    const [searchQuery, setSearchQuery] = React.useState('');
    const [searching, setSearching] = React.useState(false);

    const ratios = [
        { label: 'Original', value: 0, icon: <Maximize className="w-3 h-3" /> },
        { label: 'Square', value: 1, icon: <Square className="w-3 h-3" /> },
        { label: 'Portrait', value: 0.8, icon: <RectangleVertical className="w-3 h-3" /> },
        { label: 'Story', value: 0.5625, icon: <Smartphone className="w-3 h-3" /> },
        { label: 'Cinema', value: 1.77, icon: <Monitor className="w-3 h-3" /> },
    ];

    const gradients = [
        'linear-gradient(to right, #ff7e5f, #feb47b)',
        'linear-gradient(to right, #00c6ff, #0072ff)',
        'linear-gradient(to right, #f857a6, #ff5858)',
        'linear-gradient(120deg, #d4fc79 0%, #96e6a1 100%)',
        'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)',
    ];


    const [searchResults, setSearchResults] = React.useState<string[]>([]);

    const performSearch = (query: string) => {
        setSearching(true);
        // Generate 9 variations with different seeds to simulate a library match
        const results = Array.from({ length: 9 }).map((_, i) =>
            `https://image.pollinations.ai/prompt/${encodeURIComponent(query)}?width=1920&height=1080&nologo=true&seed=${Math.floor(Math.random() * 10000) + i}`
        );
        setSearchResults(results);
        setSearching(false);
    };

    return (
        <div className={`space-y-4 pt-4 ${embed ? '' : 'h-[calc(100vh-240px)] overflow-y-auto pr-2 scrollbar-hidden'}`}>
            {/* Custom Tabs */}
            <div className="flex bg-white/5 p-1 rounded-lg mb-4">
                <button onClick={() => setActiveTab('ratio')} className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all ${activeTab === 'ratio' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                    <Maximize className="w-3.5 h-3.5 mr-1" /> <span className="text-[10px]">Ratio</span>
                </button>
                <button onClick={() => setActiveTab('fill')} className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all ${activeTab === 'fill' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                    <Palette className="w-3.5 h-3.5 mr-1" /> <span className="text-[10px]">Fill</span>
                </button>
                <button onClick={() => setActiveTab('overlay')} className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all ${activeTab === 'overlay' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                    <Layers className="w-3.5 h-3.5 mr-1" /> <span className="text-[10px]">Overlay</span>
                </button>
                <button onClick={() => setActiveTab('library')} className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all ${activeTab === 'library' ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                    <ImageIcon className="w-3.5 h-3.5 mr-1" /> <span className="text-[10px]">Library</span>
                </button>
            </div>

            {/* TAB: LIBRARY (Background Search & Presets) */}
            {activeTab === 'library' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                    <div className="space-y-2">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Search Stock Photos (AI Gen)</label>
                        <div className="flex gap-2">
                            <Input
                                placeholder="e.g. Neon City, Nature, Sci-Fi..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && searchQuery) {
                                        performSearch(searchQuery);
                                    }
                                }}
                                className="h-8 text-xs bg-white/5 border-white/10"
                            />
                            <Button
                                size="sm"
                                className="h-8 bg-purple-600 hover:bg-purple-700"
                                onClick={() => {
                                    if (searchQuery) performSearch(searchQuery);
                                }}
                            >
                                {searching ? <RotateCw className="w-3 h-3 animate-spin" /> : 'Go'}
                            </Button>
                        </div>
                    </div>

                    {/* Search Results Grid */}
                    {searchResults.length > 0 && (
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-[9px] font-bold text-gray-400 uppercase">Results for "{searchQuery}"</label>
                                <button onClick={() => performSearch(searchQuery)} className="text-[9px] text-purple-400 hover:text-purple-300 flex items-center">
                                    <RotateCw className="w-3 h-3 mr-1" /> Load More
                                </button>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {searchResults.map((url, i) => (
                                    <div
                                        key={i}
                                        className="aspect-video rounded-md overflow-hidden cursor-pointer border border-white/10 hover:border-purple-500 hover:opacity-80 transition-all group relative"
                                        onClick={() => {
                                            updateFilter('backgroundImage', url);
                                            updateFilter('bgType', 'none');
                                        }}
                                    >
                                        <img src={url} className="w-full h-full object-cover" loading="lazy" />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                            <Download className="w-4 h-4 text-white" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Categories</label>
                        <div className="grid grid-cols-3 gap-2">
                            {['Abstract', 'Nature', 'City', 'Texture', 'Studio', 'Gradient', 'Space', 'Neon', 'Minimal'].map(cat => (
                                <Button
                                    key={cat}
                                    variant="outline"
                                    className="h-7 text-[9px] bg-white/5 border-white/10 hover:bg-white/10"
                                    onClick={() => {
                                        const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(cat + ' background wallpaper high quality')}?width=1920&height=1080&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;
                                        updateFilter('backgroundImage', url);
                                        updateFilter('bgType', 'none'); // Ensure BG is visible
                                    }}
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Curated Presets</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80',
                                'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80',
                                'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80',
                                'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&q=80',
                                'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?w=400&q=80',
                                'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80'
                            ].map((url, i) => (
                                <div
                                    key={i}
                                    className="aspect-video rounded-md overflow-hidden cursor-pointer border border-white/10 hover:border-purple-500 transition-all"
                                    onClick={() => updateFilter('backgroundImage', url)}
                                >
                                    <img src={url} className="w-full h-full object-cover" loading="lazy" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: RATIO (InstaFit) */}
            {activeTab === 'ratio' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                    <div className="grid grid-cols-3 gap-2">
                        {ratios.map(r => (
                            <Button
                                key={r.label}
                                variant={filters.bgRatio === r.value ? 'default' : 'outline'}
                                className={`h-9 text-[10px] flex flex-col gap-1 ${filters.bgRatio === r.value ? 'bg-purple-600' : 'bg-transparent border-white/20'}`}
                                onClick={() => updateFilter('bgRatio', r.value)}
                            >
                                {r.icon}
                                {r.label}
                            </Button>
                        ))}
                    </div>
                    {filters.bgRatio !== 0 && (
                        <div className="space-y-2 pt-2 border-t border-white/10">
                            <label className="text-[9px] font-bold text-gray-400 uppercase">Image Scale (Padding)</label>
                            <Slider value={[filters.bgPadding]} min={0} max={50} step={1} onValueChange={([v]) => updateFilter('bgPadding', v)} />
                        </div>
                    )}
                </div>
            )}

            {/* TAB: FILL (Background Style) */}
            {activeTab === 'fill' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                    <div className="grid grid-cols-4 gap-2 mb-4">
                        <Button variant={filters.bgType === 'none' ? 'default' : 'outline'} size="sm" onClick={() => updateFilter('bgType', 'none')} className="text-[10px]">None</Button>
                        <Button variant={filters.bgType === 'blur' ? 'default' : 'outline'} size="sm" onClick={() => updateFilter('bgType', 'blur')} className="text-[10px]">Blur</Button>
                        <Button variant={filters.bgType === 'color' ? 'default' : 'outline'} size="sm" onClick={() => updateFilter('bgType', 'color')} className="text-[10px]">Color</Button>
                        <Button variant={filters.bgType === 'gradient' ? 'default' : 'outline'} size="sm" onClick={() => updateFilter('bgType', 'gradient')} className="text-[10px]">Gradient</Button>
                    </div>

                    {filters.bgType === 'blur' && (
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold text-gray-400 uppercase">Blur Intensity</label>
                            <Slider value={[filters.bgBlurAmount]} min={0} max={100} onValueChange={([v]) => updateFilter('bgBlurAmount', v)} />
                        </div>
                    )}

                    {filters.bgType === 'color' && (
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold text-gray-400 uppercase">Solid Color</label>
                            <div className="flex gap-2">
                                <input type="color" value={filters.bgColor} onChange={(e) => updateFilter('bgColor', e.target.value)} className="w-full h-8 rounded cursor-pointer bg-transparent" />
                            </div>
                            <div className="grid grid-cols-6 gap-1 mt-2">
                                {['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00'].map(c => (
                                    <button key={c} onClick={() => updateFilter('bgColor', c)} className="w-full aspect-square rounded border border-white/10" style={{ backgroundColor: c }} />
                                ))}
                            </div>
                        </div>
                    )}

                    {filters.bgType === 'gradient' && (
                        <div className="space-y-2">
                            <label className="text-[9px] font-bold text-gray-400 uppercase">Gradient Preset</label>
                            <div className="grid grid-cols-2 gap-2">
                                {gradients.map((g, i) => (
                                    <button
                                        key={i}
                                        onClick={() => updateFilter('bgColor', g)}
                                        className="h-8 rounded border border-white/10"
                                        style={{ background: g }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* TAB: OVERLAY (Old Image Upload) */}
            {activeTab === 'overlay' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                    <div className="relative group">
                        <div
                            onClick={() => {
                                // Simplified upload logic
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = (e: any) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (ev) => updateFilter('backgroundImage', ev.target?.result as string);
                                        reader.readAsDataURL(file);
                                    }
                                };
                                input.click();
                            }}
                            className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${filters.backgroundImage ? 'border-purple-500/50 bg-purple-500/10' : 'border-white/10 hover:border-white/30 hover:bg-white/5'}`}
                        >
                            {filters.backgroundImage ? (
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden group-hover:opacity-50 transition-opacity">
                                    <img src={filters.backgroundImage} alt="Background" className="w-full h-full object-cover" />
                                </div>
                            ) : (
                                <div className="text-center">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-2">
                                        <Upload className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <span className="text-[10px] text-gray-400">Upload Overlay</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {filters.backgroundImage && (
                        <Button size="sm" variant="destructive" className="w-full h-7 text-[10px]" onClick={() => updateFilter('backgroundImage', null)}>
                            <X className="w-3 h-3 mr-2" /> Remove Image
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
};

export const VisionAnimations = ({ filters, updateFilter }: VisionToolProps) => {
    return (
        <div className="space-y-6 pt-6 h-[calc(100vh-280px)] overflow-y-auto pr-2 pb-24 scrollbar-hidden">
            <label className="text-sm font-bold text-white uppercase tracking-wider block mb-4">Motion Effects</label>

            <div className="space-y-2 mb-4 bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="flex justify-between text-[10px] text-gray-400 mb-2">
                    <span className="font-bold text-white">Animation Speed</span>
                    <span>{filters.animationSpeed}%</span>
                </div>
                <Slider
                    value={[filters.animationSpeed]}
                    min={0} max={100} step={1}
                    onValueChange={([v]) => updateFilter('animationSpeed', v)}
                />
            </div>


            {/* ATMOSPHERIC OVERLAYS (Moved to Top) */}
            <div className="space-y-4 mb-6">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Atmospheric Overlays</label>
                <div className="grid grid-cols-4 gap-2">
                    {['none', 'rain', 'snow', 'particles', 'lightleak',
                        'fog', 'fireflies', 'confetti', 'bokehs', 'matrix',
                        'embers', 'hearts', 'scanline', 'glitch', 'clouds', 'stars',
                        'bubbles', 'leaves', 'petals', 'feathers', 'dandelion',
                        'blizzard', 'sandstorm', 'thunder', 'caustics', 'pollen',
                        'net', 'binary', 'hex', 'runes', 'laser', 'hud', 'circuit', 'signal',
                        'aurora', 'flare', 'prism', 'shimmer', 'searchlight',
                        'film', 'vhs', 'crt', 'dust', 'paper', 'cracked', 'noise'].map((o) => (
                            <Button
                                key={o}
                                variant={filters.animationOverlay === o ? 'default' : 'outline'}
                                size="sm"
                                className={`text-[10px] h-8 px-1 truncate capitalize ${filters.animationOverlay === o ? 'bg-purple-600' : 'bg-transparent border-white/20'}`}
                                onClick={() => updateFilter('animationOverlay', o)}
                            >
                                {o}
                            </Button>
                        ))}
                </div>
            </div>

            <div className="space-y-4 pb-24 pr-2">
                {/* Basic */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Basic Loop</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['none', 'spin', 'pulse', 'float', 'slideshow', 'shake', 'wobble', 'heartbeat'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a}</Button>
                        ))}
                    </div>
                </div>

                {/* 3D & Fun */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">3D & Fun</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['flipX', 'flipY', 'rubberBand', 'tada', 'jello', 'headShake', 'swing', 'flash'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a}</Button>
                        ))}
                    </div>
                </div>

                {/* Bouncing Entrances */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Bouncing</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['bounce', 'bounceIn', 'bounceInDown', 'bounceInUp', 'bounceInLeft', 'bounceInRight'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('bounceIn', 'In ')}</Button>
                        ))}
                    </div>
                </div>

                {/* Fading Entrances */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Fading</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['fadeInDown', 'fadeInUp', 'fadeInLeft', 'fadeInRight', 'fadeInDownBig', 'fadeInUpBig'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('fadeIn', 'In ')}</Button>
                        ))}
                    </div>
                </div>

                {/* Modern Entrances */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Zoom & Rotate</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['zoomRotate', 'zoomIn', 'zoomInDown', 'zoomInUp', 'rotateIn', 'rotateInDownLeft'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('zoomIn', 'Zoom ').replace('rotateIn', 'Rot ')}</Button>
                        ))}
                    </div>
                </div>

                {/* Special & Glitch */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Special FX</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['glitch', 'flicker', 'vibrate', 'hinge', 'jackInTheBox', 'rollIn', 'blurPulse', 'hueRotate', 'sepiaFlash'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a}</Button>
                        ))}
                    </div>
                </div>

                {/* Back Entrances */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Back Entrances</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['backInDown', 'backInUp', 'backInLeft', 'backInRight'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('backIn', '')}</Button>
                        ))}
                    </div>
                </div>

                {/* LightSpeed */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">LightSpeed</span>
                    <div className="grid grid-cols-2 gap-2">
                        {['lightSpeedInRight', 'lightSpeedInLeft'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('lightSpeedIn', 'In ')}</Button>
                        ))}
                    </div>
                </div>

                {/* Geometric */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Geometric & Wild</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['rotateScale', 'accordion', 'rollOut', 'puffIn', 'puffOut', 'vanishIn', 'vanishOut'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a}</Button>
                        ))}
                    </div>
                </div>

                {/* Text & Focus */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Text & Focus</span>
                    <div className="grid grid-cols-3 gap-2">
                        {['blurFocus', 'trackingIn', 'trackingOut', 'swashIn', 'swashOut'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('tracking', 'Track ')}</Button>
                        ))}
                    </div>
                </div>

                {/* Perspective */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Perspective</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['perspectiveDown', 'perspectiveUp', 'perspectiveLeft', 'perspectiveRight'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('perspective', '')}</Button>
                        ))}
                    </div>
                </div>

                {/* Tin */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Tin</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['tinDownIn', 'tinUpIn', 'tinLeftIn', 'tinRightIn'].map(a => (
                            <Button key={a} variant={filters.animationType === a ? 'default' : 'outline'} className={`h-8 text-[9px] capitalize px-1 ${filters.animationType === a ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('animationType', a)}>{a.replace('tin', '').replace('In', '')}</Button>
                        ))}
                    </div>
                </div>

                {/* Ultimate Pack (New) */}
                <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-bold text-amber-400">Ultimate Pack (New)</span>
                    <div className="grid grid-cols-4 gap-2">
                        {['glitchHeavy', 'pixelate', 'shred', 'slice', 'jitter',
                            'warpSlow', 'warpFast', 'stretchH', 'stretchV', 'compress', 'liquid',
                            'pendulum', 'propeller', 'clockTick', 'counterTick', 'swirlIn', 'swirlOut',
                            'dollyZoom', 'panLeftRight', 'tiltUpDown', 'kenBurns', 'vertigo',
                            'blurPulseStrong', 'ghosting', 'doubleVision', 'heartbeatFast',
                            'bounceCrazy', 'rubberBand2', 'slingShot', 'earthquake', 'tornado', 'popOut', 'implode',
                            'pulseFast', 'flashStrong', 'shakeVertical', 'shakeHorizontal', 'bounceUp', 'bounceDown', 'spinReverse'].map(a => (
                                <Button
                                    key={a}
                                    variant={filters.animationType === a ? 'default' : 'outline'}
                                    className={`h-8 text-[9px] capitalize px-1 truncate ${filters.animationType === a ? 'bg-amber-600 text-white' : 'bg-transparent border-white/20'}`}
                                    onClick={() => updateFilter('animationType', a)}
                                >
                                    {a.replace(/([A-Z])/g, ' $1').trim()}
                                </Button>
                            ))}
                    </div>
                </div>

            </div>

        </div >


    );
};

export const VisionMirror = ({ filters, updateFilter }: VisionToolProps) => {

    // Feature Lists
    // Feature Lists (Curated for best UX)
    const creative = [
        { id: 'water-reflect', label: 'Water' }, { id: 'ghost-mirror', label: 'Ghost' },
        { id: 'diamond-split', label: 'Diamond' }, { id: 'frame-simple', label: 'Frame' },
    ];

    const warps = [
        { id: 'warp-spiral', label: 'Spiral' }, { id: 'warp-circle', label: 'Lens' },
        { id: 'warp-wavy', label: 'Wavy' }, { id: 'warp-scan', label: 'Scanline' },
    ];


    const rifts = [
        { id: 'rift-v-shake', label: 'V-Shake' }, { id: 'rift-h-shake', label: 'H-Shake' }, { id: 'rift-checker', label: 'Matrix' }, { id: 'rift-zipper', label: 'Zipper' },
    ];

    const renderButtons = (items: { id: string, label: string }[]) => (
        <div className="grid grid-cols-4 gap-2">
            {items.map(item => (
                <Button
                    key={item.id}
                    variant={filters.mirrorType === item.id ? 'default' : 'outline'}
                    className={`h-8 text-[10px] ${filters.mirrorType === item.id ? 'bg-purple-600' : 'bg-transparent border-white/20'}`}
                    onClick={() => updateFilter('mirrorType', item.id)}
                >
                    {item.label}
                </Button>
            ))}
        </div>
    );

    return (
        <div className="space-y-6 pt-6 h-[calc(100vh-280px)] overflow-y-auto pr-2 pb-24 scrollbar-hidden">
            <label className="text-sm font-bold text-white uppercase tracking-wider block mb-4">FX Studio</label>

            {/* Main Controls */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <Button variant={filters.mirrorType === 'none' ? 'default' : 'outline'} className={`h-10 ${filters.mirrorType === 'none' ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('mirrorType', 'none')}>Normal</Button>
                <Button variant={filters.mirrorType === 'kaleidoscope' ? 'default' : 'outline'} className={`h-10 ${filters.mirrorType === 'kaleidoscope' ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('mirrorType', 'kaleidoscope')}>Standard Quad</Button>
                <Button variant={filters.mirrorType === 'mirror-x' ? 'default' : 'outline'} className={`h-10 ${filters.mirrorType === 'mirror-x' ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('mirrorType', 'mirror-x')}>Mirror H</Button>
                <Button variant={filters.mirrorType === 'mirror-y' ? 'default' : 'outline'} className={`h-10 ${filters.mirrorType === 'mirror-y' ? 'bg-purple-600' : 'bg-transparent border-white/20'}`} onClick={() => updateFilter('mirrorType', 'mirror-y')}>Mirror V</Button>
            </div>

            <div className="space-y-4">
                <div><span className="text-xs font-bold text-gray-400 uppercase mb-2 block">Creative FX</span>{renderButtons(creative)}</div>
                <div><span className="text-xs font-bold text-gray-400 uppercase mb-2 block">Reality Warp</span>{renderButtons(warps)}</div>
                <div><span className="text-xs font-bold text-gray-400 uppercase mb-2 block">Dimension Rifts</span>{renderButtons(rifts)}</div>
            </div>
        </div>
    );
};

export const VisionZoom = ({ filters, updateFilter }: VisionToolProps) => {
    return (
        <div className="space-y-6 pt-6">
            <label className="text-sm font-bold text-white uppercase tracking-wider block mb-4">Smart View</label>
            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between text-[10px] text-gray-400">
                        <span>Zoom Level</span>
                        <span>{filters.zoomLevel}%</span>
                    </div>
                    <Slider
                        value={[filters.zoomLevel]}
                        min={10} max={300} step={5}
                        onValueChange={([v]) => updateFilter('zoomLevel', v)}
                    />
                </div>
                <Button
                    size="sm" variant="outline"
                    className="w-full bg-transparent border-white/20 text-xs"
                    onClick={() => updateFilter('zoomLevel', 100)}
                >
                    Reset Zoom
                </Button>
            </div>
        </div>
    );
};

export const VisionRetro = ({ filters, updateFilter }: VisionToolProps) => {
    return (
        <div className="space-y-6 pt-6">
            <label className="text-sm font-bold text-white uppercase tracking-wider block mb-4">Retro Lab</label>
            <div className="space-y-4">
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
        </div>
    );
};
// SMART VISION COMPONENT
export const VisionSmart = ({ filters, updateFilter, embed = false }: VisionToolProps) => {
    return (
        <div className={`space-y-6 pt-4 ${embed ? '' : 'h-[calc(100vh-240px)] overflow-y-auto pr-2 scrollbar-hidden'}`}>

            {/* 1. SMART RELIGHT */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-yellow-400" /> Smart Relight
                    </label>
                    <span className="text-xs text-gray-400">3D Lighting</span>
                </div>

                <div className="bg-white/5 p-4 rounded-xl space-y-4 border border-white/10">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Intensity</span>
                            <span>{filters.relightIntensity}%</span>
                        </div>
                        <Slider
                            value={[filters.relightIntensity]}
                            max={100}
                            step={1}
                            onValueChange={([v]) => updateFilter('relightIntensity', v)}
                            className="py-2"
                        />
                    </div>

                    {filters.relightIntensity > 0 && (
                        <>
                            {/* Light Position Pad */}
                            <div className="space-y-2">
                                <span className="text-xs text-gray-400">Light Source Position</span>
                                <div className="relative w-full h-32 bg-black/40 rounded-lg border border-white/10 overflow-hidden cursor-crosshair group">
                                    {/* Grid Lines */}
                                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-20 pointer-events-none">
                                        {[...Array(16)].map((_, i) => <div key={i} className="border-r border-b border-white/30" />)}
                                    </div>

                                    {/* Light Source Indicator */}
                                    <div
                                        className="absolute w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.8)] transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform group-active:scale-125"
                                        style={{ left: `${filters.relightX}%`, top: `${filters.relightY}%` }}
                                    />

                                    {/* Hit Area for Click/Drag (Simplified as click for now) */}
                                    <div
                                        className="absolute inset-0 z-10"
                                        onClick={(e) => {
                                            const rect = e.currentTarget.getBoundingClientRect();
                                            const x = ((e.clientX - rect.left) / rect.width) * 100;
                                            const y = ((e.clientY - rect.top) / rect.height) * 100;
                                            updateFilter('relightX', Math.round(x));
                                            updateFilter('relightY', Math.round(y));
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <span className="text-xs text-gray-400">Light Color</span>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hidden">
                                    {['#ffffff', '#ffed4a', '#ff9f43', '#ff6b6b', '#54a0ff', '#5f27cd', '#00d2d3'].map(color => (
                                        <button
                                            key={color}
                                            onClick={() => updateFilter('relightColor', color)}
                                            className={`w-6 h-6 rounded-full border transform transition-all hover:scale-110 ${filters.relightColor === color ? 'border-white scale-110 shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'border-transparent opacity-70'}`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                    <input
                                        type="color"
                                        value={filters.relightColor}
                                        onChange={(e) => updateFilter('relightColor', e.target.value)}
                                        className="w-6 h-6 rounded-full bg-transparent border-none p-0 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* 2. STYLE TRANSFER */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Paintbrush className="w-4 h-4 text-pink-400" /> AI Style Transfer
                    </label>
                    <span className="text-xs text-gray-400">Art Filters</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {[
                        // 1. Artist Styles
                        { id: 'none', label: 'None', color: 'bg-gray-800' },
                        { id: 'sketch', label: 'Sketch', color: 'bg-white text-black' },
                        { id: 'oil', label: 'Oil Paint', color: 'bg-gradient-to-br from-yellow-400 to-red-500' },
                        { id: 'watercolor', label: 'Watercolor', color: 'bg-blue-300' },
                        { id: 'inkWash', label: 'Ink Wash', color: 'bg-neutral-400' },
                        { id: 'charcoal', label: 'Charcoal', color: 'bg-neutral-800 text-gray-400' },
                        { id: 'popArt', label: 'Pop Art', color: 'bg-yellow-400 text-red-600 font-black' },
                        { id: 'posterize', label: 'Poster', color: 'bg-indigo-500' },

                        // 2. Tech & Sci-Fi
                        { id: 'neon', label: 'Neon', color: 'bg-black border border-cyan-400 shadow-[0_0_10px_cyan]' },
                        { id: 'pixel', label: 'Pixel', color: 'bg-green-600' },
                        { id: 'blueprint', label: 'Blueprint', color: 'bg-blue-700 text-white border border-white/20' },
                        { id: 'cyberpunk', label: 'Cyberpunk', color: 'bg-purple-900 border border-pink-500 text-pink-300' },
                        { id: 'thermal', label: 'Thermal', color: 'bg-gradient-to-r from-blue-600 via-red-500 to-yellow-400' },
                        { id: 'nightVision', label: 'Night Vis', color: 'bg-green-900 text-green-400' },

                        // 3. Creative FX
                        { id: 'comic', label: 'Comic', color: 'bg-yellow-300 text-black border-2 border-black' },
                        { id: 'crystallize', label: 'Crystal', color: 'bg-blue-400' },
                        { id: 'emboss', label: 'Emboss', color: 'bg-gray-400 text-gray-800 shadow-inner' },
                        { id: 'sharpen', label: 'Smart Sharp', color: 'bg-teal-600' },
                        { id: 'softFocus', label: 'Soft Glow', color: 'bg-pink-200 text-pink-700 blur-[0.5px]' },
                        { id: 'solarize', label: 'Solarize', color: 'bg-orange-600 invert' },
                        { id: 'hueShift', label: 'Psycho', color: 'bg-gradient-to-r from-red-500 to-blue-500' },

                    ].map((style) => (
                        <button
                            key={style.id}
                            onClick={() => updateFilter('styleTransfer', style.id)}
                            className={`h-20 rounded-xl relative overflow-hidden group transition-all duration-300 ${filters.styleTransfer === style.id ? 'ring-2 ring-white scale-105' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                        >
                            <div className={`absolute inset-0 ${style.color} flex items-center justify-center font-bold text-xs p-2 text-center`}>
                                {style.label === 'Neon' ? <span className="text-cyan-400 drop-shadow-[0_0_2px_cyan]">NEON</span> : style.label}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* 3. SMART FOCUS (Tilt-Shift) */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Aperture className="w-4 h-4 text-green-400" /> Smart Focus
                    </label>
                    <span className="text-xs text-gray-400">Tilt-Shift</span>
                </div>

                <div className="bg-white/5 p-4 rounded-xl space-y-4 border border-white/10">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Focus Radius</span>
                            <span>{filters.selRadialRadiusX}%</span>
                        </div>
                        <Slider
                            value={[filters.selRadialRadiusX]}
                            min={0} max={100} step={1}
                            onValueChange={([v]) => {
                                updateFilter('selRadialRadiusX', v);
                                updateFilter('selRadialRadiusY', v); // Keep circular for now
                            }}
                        />
                    </div>
                    {filters.selRadialRadiusX < 100 && (
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Blur Strength (Feather)</span>
                                <span>{filters.selRadialFeather}px</span>
                            </div>
                            <Slider
                                value={[filters.selRadialFeather]}
                                min={0} max={50} step={1}
                                onValueChange={([v]) => updateFilter('selRadialFeather', v)}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* NEW: AI PORTRAIT & FACE FEATURES */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <ScanFace className="w-4 h-4 text-rose-400" /> AI Portrait
                    </label>
                    <span className="text-xs text-gray-400">Smart Face Tools</span>
                </div>

                <div className="bg-white/5 p-4 rounded-xl space-y-4 border border-white/10">
                    {/* 1. Portrait Blur (Bokeh) */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Portrait Blur (Bokeh)</span>
                            <span>{filters.portraitBlur || 0}px</span>
                        </div>
                        <Slider
                            value={[filters.portraitBlur || 0]}
                            min={0} max={20} step={1}
                            onValueChange={([v]) => updateFilter('portraitBlur', v)}
                        />
                    </div>

                    {/* 2. Color Pop */}
                    <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-gray-400">Color Pop (B&W Background)</span>
                        <Button
                            variant={filters.portraitColorPop ? "default" : "outline"}
                            size="sm"
                            className={`h-6 text-[10px] ${filters.portraitColorPop ? 'bg-rose-600' : ''}`}
                            onClick={() => updateFilter('portraitColorPop', !filters.portraitColorPop)}
                        >
                            {filters.portraitColorPop ? 'Active' : 'Enable'}
                        </Button>
                    </div>

                    {/* 3. Face Spotlight */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Face Spotlight</span>
                            <span>{filters.faceSpotlight || 0}%</span>
                        </div>
                        <Slider
                            value={[filters.faceSpotlight || 0]}
                            min={0} max={100} step={1}
                            onValueChange={([v]) => updateFilter('faceSpotlight', v)}
                        />
                    </div>

                    {/* 4. Smart Actions */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                        <Button variant="outline" className="h-8 text-[10px]" onClick={() => updateFilter('triggerSmartCrop', Date.now())}>
                            <Crop className="w-3 h-3 mr-1" /> Auto Headshot
                        </Button>
                        <Button variant="outline" className={`h-8 text-[10px] ${filters.showEmotions ? 'bg-blue-500/20 text-blue-300' : ''}`} onClick={() => updateFilter('showEmotions', !filters.showEmotions)}>
                            <Smile className="w-3 h-3 mr-1" /> Scan Emotions
                        </Button>
                    </div>
                </div>
            </div>

            {/* 4. SMART AUTOMAGIC */}
            <div className="space-y-4 pb-12">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" /> Auto Enhance
                    </label>
                </div>
                <Button
                    variant="outline"
                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 border-none text-white font-bold"
                    onClick={() => {
                        // Magic Enhance Logic
                        updateFilter('contrast', 110);
                        updateFilter('brightness', 105);
                        updateFilter('saturate', 120);
                        updateFilter('vibrance', 20);
                        updateFilter('clarity', 15);
                        updateFilter('sharpen', 10);
                    }}
                >
                    <Wand2 className="w-4 h-4 mr-2 text-yellow-300 animate-pulse" /> Apply Magic Fix
                </Button>
            </div>
        </div >
    );
};

// MAGIC STUDIO COMPONENT
export const VisionMagic = ({ filters, updateFilter, onSave }: VisionToolProps) => {
    return (
        <div className="space-y-6 pt-4 h-[calc(100vh-240px)] overflow-y-auto pr-2 scrollbar-hidden">

            {/* SAVE BUTTON (Magic Studio Exclusive) */}
            <div className="p-4 rounded-xl border border-white/10 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <Download className="w-4 h-4 text-purple-400" /> Save Work
                    </h3>
                </div>
                <p className="text-[10px] text-gray-400 mb-3">Save your magical edits instantly as a high-quality PNG.</p>
                <Button
                    onClick={onSave}
                    className="w-full bg-white text-black hover:bg-gray-200 font-bold text-xs h-8"
                >
                    Save Image
                </Button>
            </div>

            {/* 1. CINEMATIC MODE */}
            <div className={`p-4 rounded-xl border transition-all duration-300 ${filters.isCinematic ? 'bg-orange-900/20 border-orange-500/50' : 'bg-white/5 border-white/10'}`}>
                <div className="flex items-center justify-between mb-4">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Film className="w-4 h-4 text-orange-400" /> Cinematic Mode
                    </label>
                    <div className="flex items-center gap-2">
                        <span className={`text-[10px] uppercase font-bold ${filters.isCinematic ? 'text-orange-400' : 'text-gray-500'}`}>
                            {filters.isCinematic ? 'Active' : 'Off'}
                        </span>
                        <button
                            onClick={() => {
                                const newValue = !filters.isCinematic;
                                updateFilter('isCinematic', newValue);
                                updateFilter('animationType', newValue ? 'cinematicMove' : 'none');
                            }}
                            className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${filters.isCinematic ? 'bg-orange-500' : 'bg-gray-700'}`}
                        >
                            <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300 ${filters.isCinematic ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>
                </div>

                {filters.isCinematic && (
                    <div className="text-[10px] text-gray-400 space-y-1">
                        <div className="flex items-center gap-2"><div className="w-1 h-1 bg-orange-400 rounded-full" /> Teal & Orange Grade</div>
                        <div className="flex items-center gap-2"><div className="w-1 h-1 bg-orange-400 rounded-full" /> Letterbox (21:9)</div>
                        <div className="flex items-center gap-2"><div className="w-1 h-1 bg-orange-400 rounded-full" /> 3D Camera Motion</div>

                    </div>
                )}
            </div>

            {/* 2. MAGIC ERASER (Healing) */}
            <div className={`p-4 rounded-xl border transition-all duration-300 ${filters.isHealing ? 'bg-red-900/20 border-red-500/50' : 'bg-white/5 border-white/10'}`}>
                <div className="flex items-center justify-between mb-4">
                    <label className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <Paintbrush className="w-4 h-4 text-red-400" /> Magic Eraser
                    </label>
                    <div className="flex items-center gap-2">
                        <span className={`text-[10px] uppercase font-bold ${filters.isHealing ? 'text-red-400' : 'text-gray-500'}`}>
                            {filters.isHealing ? 'Painting' : 'Off'}
                        </span>
                        <button
                            onClick={() => updateFilter('isHealing', !filters.isHealing)}
                            className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${filters.isHealing ? 'bg-red-500' : 'bg-gray-700'}`}
                        >
                            <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300 ${filters.isHealing ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>
                </div>

                {filters.isHealing && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <div className="p-3 bg-black/20 rounded-lg border border-white/5 text-[10px] text-gray-400">
                            Paint over the object you want to remove. Wait a moment after releasing for the magic to happen.
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs text-gray-400">
                                <span>Brush Size {filters.healingBrushSize}px</span>
                                <button
                                    onClick={() => {
                                        const paths = filters.healingPaths || [];
                                        if (paths.length > 0) {
                                            updateFilter('healingPaths', paths.slice(0, -1));
                                        }
                                    }}
                                    disabled={!filters.healingPaths || filters.healingPaths.length === 0}
                                    className="flex items-center gap-1 text-[10px] bg-white/10 hover:bg-white/20 px-2 py-1 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <RotateCcw className="w-3 h-3" /> Undo
                                </button>
                                <button
                                    onClick={() => updateFilter('healingPaths', [])}
                                    disabled={!filters.healingPaths || filters.healingPaths.length === 0}
                                    className="flex items-center gap-1 text-[10px] bg-red-500/20 hover:bg-red-500/30 text-red-400 px-2 py-1 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Trash2 className="w-3 h-3" /> Reset
                                </button>
                            </div>
                            <Slider
                                value={[filters.healingBrushSize]}
                                min={5}
                                max={100}
                                step={5}
                                onValueChange={([v]) => updateFilter('healingBrushSize', v)}
                            />

                            <div className="pt-2 border-t border-white/10 space-y-2">
                                {/* HEALING MODE TOGGLE */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => updateFilter('healingMode', 'clone')}
                                        className={`flex-1 text-[10px] py-1.5 rounded-md border transition-all ${filters.healingMode !== 'color' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-600'}`}
                                    >
                                        Smart Clone
                                    </button>
                                    <button
                                        onClick={() => updateFilter('healingMode', 'color')}
                                        className={`flex-1 text-[10px] py-1.5 rounded-md border transition-all ${filters.healingMode === 'color' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-600'}`}
                                    >
                                        Solid Color
                                    </button>
                                </div>

                                {/* COLOR PALETTE (Only visible in Color Mode) */}
                                {filters.healingMode === 'color' && (
                                    <div className="space-y-2 pt-2">
                                        <div className="flex justify-between text-xs text-gray-400">
                                            <span>Fill Color</span>
                                            <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: filters.healingColor || '#000000' }} />
                                        </div>
                                        <div className="grid grid-cols-5 gap-2">
                                            {['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#808080', '#A52A2A'].map((color) => (
                                                <button
                                                    key={color}
                                                    onClick={() => updateFilter('healingColor', color)}
                                                    className={`w-full aspect-square rounded-md border ${filters.healingColor === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'} transition-all`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                        <div className="relative">
                                            <label className="text-[10px] text-gray-500 mb-1 block">Custom Color</label>
                                            <div className="flex gap-2">
                                                {/* Visual Color Picker (Standard Input) */}
                                                <div className="relative flex-1 group">
                                                    <input
                                                        type="color"
                                                        value={filters.healingColor || '#000000'}
                                                        onChange={(e) => updateFilter('healingColor', e.target.value)}
                                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    />
                                                    <div
                                                        className="w-full h-8 rounded-md border border-white/20 flex items-center justify-center gap-2 text-xs bg-white/5 group-hover:bg-white/10 transition-colors"
                                                        style={{ backgroundColor: filters.healingColor || '#000000' }}
                                                    >
                                                        <span className="mix-blend-difference text-white drop-shadow-md font-medium">Choose Color</span>
                                                    </div>
                                                </div>

                                                {/* Eyedropper Button */}
                                                <button
                                                    onClick={() => {
                                                        // @ts-ignore
                                                        if (!window.EyeDropper) {
                                                            alert('Your browser does not support the Eyedropper tool');
                                                            return;
                                                        }
                                                        // @ts-ignore
                                                        const dropper = new window.EyeDropper();
                                                        dropper.open().then((result: any) => {
                                                            updateFilter('healingColor', result.sRGBHex);
                                                        });
                                                    }}
                                                    className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-md border border-white/10 hover:bg-white/20 transition-colors"
                                                    title="Pick from Screen"
                                                >
                                                    <Pipette className="w-4 h-4 text-gray-300" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};
