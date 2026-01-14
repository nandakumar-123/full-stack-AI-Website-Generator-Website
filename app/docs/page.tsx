"use client";

import React from 'react';
import Header from '../_components/Header';
import Footer from '../_components/Footer';
import { Button } from '@/components/ui/button';
import { Download, BookOpen, Layers, Image as ImageIcon, Video, Camera } from 'lucide-react';
import Link from 'next/link';

const DocumentationPage = () => {

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = '/docs/user-manual.txt';
        link.download = 'CraftlyAI-User-Manual.txt';
        link.click();
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-12">

                {/* Hero Section */}
                <section className="text-center mb-16 space-y-6">
                    <div className="inline-flex items-center justify-center p-3 bg-purple-100 rounded-full mb-4">
                        <BookOpen className="w-8 h-8 text-purple-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                        Documentation & Features
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Everything you need to know about Craftly AI. Explore our powerful features or download the full manual below.
                    </p>
                    <Button
                        onClick={handleDownload}
                        size="lg"
                        className="mt-8 bg-gray-900 text-white hover:bg-gray-800 shadow-xl"
                    >
                        <Download className="w-5 h-5 mr-2" />
                        Download User Manual
                    </Button>
                </section>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">

                    {/* Website Builder */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Layers className="w-6 h-6 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold">Website Builder</h2>
                        </div>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex gap-2">
                                <span className="text-blue-500">•</span> AI-Powered Generation from text prompts
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-500">•</span> Modern tech stack (React, Tailwind, Lucide)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-500">•</span> Fully responsive and mobile-friendly designs
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-500">•</span> Real-time interactive preview
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-500">•</span> Code View for easy export and inspection
                            </li>
                        </ul>
                    </div>

                    {/* Image Generator */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-purple-100 rounded-lg">
                                <ImageIcon className="w-6 h-6 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold">Image Studio</h2>
                        </div>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex gap-2">
                                <span className="text-purple-500">•</span> High-quality Text-to-Image generation
                            </li>
                            <li className="flex gap-2">
                                <span className="text-purple-500">•</span> Voice input for seamless prompting
                            </li>
                            <li className="flex gap-2">
                                <span className="text-purple-500">•</span> Magic Optimize to enhance your prompts
                            </li>
                            <li className="flex gap-2">
                                <span className="text-purple-500">•</span> Full Editing Suite: Filters, Stickers, Text
                            </li>
                            <li className="flex gap-2">
                                <span className="text-purple-500">•</span> Artistic Frames and Overlays
                            </li>
                        </ul>
                    </div>

                    {/* Vision Craft */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-green-100 rounded-lg">
                                <Camera className="w-6 h-6 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold">Vision Craft</h2>
                        </div>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex gap-2">
                                <span className="text-green-500">•</span> Global HSL and Curves adjustments
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500">•</span> AI Background Removal and Replacement
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500">•</span> Professional Healing and Retouch tools
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500">•</span> Advanced filters (Glitch, Pixelate, Halftone)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500">•</span> Export to GIF and Video formats
                            </li>
                        </ul>
                    </div>

                    {/* Motion Craft */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-pink-100 rounded-lg">
                                <Video className="w-6 h-6 text-pink-600" />
                            </div>
                            <h2 className="text-2xl font-bold">Motion Craft</h2>
                        </div>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex gap-2">
                                <span className="text-pink-500">•</span> Full timeline video editing
                            </li>
                            <li className="flex gap-2">
                                <span className="text-pink-500">•</span> Cinematic Color Grading presets
                            </li>
                            <li className="flex gap-2">
                                <span className="text-pink-500">•</span> Particle effects (Snow, Rain, Fire)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-pink-500">•</span> Green Screen and Chroma Key
                            </li>
                            <li className="flex gap-2">
                                <span className="text-pink-500">•</span> Webcam recording and integration
                            </li>
                        </ul>
                    </div>

                </div>

            </main>
            <Footer />
        </div>
    );
};

export default DocumentationPage;
