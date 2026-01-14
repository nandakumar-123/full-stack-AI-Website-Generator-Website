"use client";
import React, { useRef } from 'react';
import { Wand2, Layout, Code, Smartphone, Zap, Palette, Sticker, Video } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: Video,
        title: 'Professional Video Editor',
        description: 'Edit videos with AI-powered social filters like Thermal, X-Ray, and Glitch. Perfect for TikTok and Reels.',
        bg: 'bg-pink-50',
        color: 'text-pink-600'
    },
    {
        icon: Sticker,
        title: 'Sticker Studio',
        description: 'Drag & drop interactive stickers. Create engaging content with our vast library of emojis and graphics.',
        bg: 'bg-yellow-50',
        color: 'text-yellow-600'
    },
    {
        icon: Palette,
        title: 'Cinematic Grading',
        description: 'Replicate famous film looks with one click. From Cyberpunk to Vintage Film, we have it all.',
        bg: 'bg-purple-50',
        color: 'text-purple-600'
    },
    {
        icon: Wand2,
        title: 'Instant Text-to-Website',
        description: 'Describe your idea and our AI builds the complete layout, copy, and code in seconds.',
        bg: 'bg-blue-50',
        color: 'text-blue-600'
    },
    {
        icon: Code,
        title: 'Clean Code Export',
        description: 'Export production-ready React, Next.js, and Tailwind CSS code directly to your workflow.',
        bg: 'bg-green-50',
        color: 'text-green-600'
    },
    {
        icon: Zap,
        title: 'Auto-Motions',
        description: 'Add dynamic movements like Heartbeat, Drift, and Crash Zoom to your videos automatically.',
        bg: 'bg-orange-50',
        color: 'text-orange-600'
    },
    {
        icon: Layout,
        title: 'Multi-Page Apps',
        description: 'Generate complex multi-page applications with consistent navigation and design systems.',
        bg: 'bg-indigo-50',
        color: 'text-indigo-600'
    },
    {
        icon: Smartphone,
        title: 'Mobile First',
        description: 'Every site and video is optimized for mobile viewing, ensuring maximum engagement.',
        bg: 'bg-teal-50',
        color: 'text-teal-600'
    }
];

export default function Features() {
    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Animate Header
        gsap.fromTo(headerRef.current,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 80%",
                }
            }
        );

        // Animate Cards Stagger
        const cards = Array.from(cardsRef.current?.children || []);

        gsap.fromTo(cards,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: cardsRef.current,
                    start: "top 75%",
                }
            }
        );

    }, { scope: containerRef });

    return (
        <section id="features" ref={containerRef} className="py-24 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={headerRef} className="text-center mb-16 opacity-0">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-6">
                        The Ultimate Creative Suite
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Whether you're building a SaaS platform or editing your next masterpiece, we have the tools you need.
                    </p>
                </div>

                <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-transparent hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-500/10 rounded-3xl pointer-events-none transition-colors duration-300"></div>
                            <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300 shadow-sm group-hover:shadow-md ring-1 ring-black/5`}>
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-purple-600 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
