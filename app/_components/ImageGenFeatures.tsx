"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Wand2, Image as ImageIcon, Sliders, Layers, Sparkles, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: ImageIcon,
        title: 'Text-to-Image',
        description: 'Generate high-quality, royalty-free assets for your website instantly. Just describe what you need.'
    },
    {
        icon: Layers,
        title: 'Image Variations',
        description: 'Upload a reference image and let AI remix it. Perfect for maintaining style consistency.'
    },
    {
        icon: Sliders,
        title: 'Pro Editor',
        description: 'Built-in advanced editor. Crop, filter, rotate, and fine-tune your assets without leaving the app.'
    },
    {
        icon: Sparkles,
        title: 'Magic Enhance',
        description: 'One-click prompt enhancement helps you get professional results even from simple descriptions.'
    }
];

export default function ImageGenFeatures() {
    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium">
                            <Wand2 className="w-4 h-4" />
                            <span>Built-in Design Studio</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Never search for <br /> stock photos again.
                        </h2>

                        <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                            Our integrated AI Image Studio lets you generate, edit, and manage professional assets directly within your workflow. No subscriptions to external tools needed.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-400">
                                        <feature.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                                        <p className="text-sm text-gray-400">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link href="/image-generator">
                                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-full px-8 h-12">
                                    Start Creating Art <Wand2 className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-800/50 backdrop-blur-sm">
                            <img
                                src="https://img.freepik.com/free-photo/view-3d-futuristic-car_23-2151006563.jpg"
                                alt="AI Generator Interface"
                                className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-700"
                            />

                            {/* Floating Badge */}
                            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-900/90 border border-white/10 backdrop-blur-md flex items-center gap-4 shadow-lg transform hover:scale-105 transition-transform">
                                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                                    <Download className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">Generation Complete</p>
                                    <p className="text-xs text-gray-400">Ready to export to your website</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
