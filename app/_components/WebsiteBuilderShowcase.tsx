"use client";
import React, { useRef } from 'react';
import { Rocket, Code2, Search, Smartphone, Layers, Globe } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const websiteFeatures = [
    {
        icon: Rocket,
        title: "Text-to-Website",
        description: "Transform simple text prompts into fully functional, multi-page websites in seconds. No drag-and-drop required.",
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        icon: Code2,
        title: "Clean React Export",
        description: "Get production-ready code. We export standard Next.js, Tailwind CSS, and React components that developers love.",
        color: "text-purple-600",
        bg: "bg-purple-50"
    },
    {
        icon: Search,
        title: "SEO Optimized",
        description: "Every site comes with semantic HTML, meta tags, and fast loading speeds out of the box for better ranking.",
        color: "text-green-600",
        bg: "bg-green-50"
    },
    {
        icon: Smartphone,
        title: "Mobile Responsive",
        description: "Designs automatically adapt to all screen sizes. Your site will look stunning on phones, tablets, and desktops.",
        color: "text-orange-600",
        bg: "bg-orange-50"
    },
    {
        icon: Layers,
        title: "Modern UI Components",
        description: "Access a vast library of pre-built, modern UI components like Shadcn/UI for a premium look and feel.",
        color: "text-pink-600",
        bg: "bg-pink-50"
    },
    {
        icon: Globe,
        title: "Instant Deployment",
        description: "Deploy your site with one click to Vercel or your preferred hosting provider. Go live in minutes.",
        color: "text-indigo-600",
        bg: "bg-indigo-50"
    }
];

export default function WebsiteBuilderShowcase() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            }
        });

        tl.fromTo(titleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8 }
        );

        tl.fromTo(gridRef.current?.children || [],
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1 },
            "-=0.4"
        );
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Background Blob */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl -z-10 animate-aurora opacity-70 mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-50/50 rounded-full blur-3xl -z-10 animate-aurora animation-delay-2000 opacity-70 mix-blend-multiply"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
                        Website Builder
                    </span>
                    <h2 ref={titleRef} className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                        Build Professional Websites <br /> <span className="text-blue-600">Without Coding</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Focus on your content and business. Let our AI handle the design, responsiveness, and code quality.
                    </p>
                </div>

                <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {websiteFeatures.map((feature, index) => (
                        <div key={index} className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm">
                            <div className={`shrink-0 w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center ${feature.color}`}>
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* VISUAL SHOWCASE SECTION */}
                <div className="mt-32">
                    <div className="text-center mb-16">
                        <span className="inline-block py-1 px-3 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold mb-4">
                            Made with Craftly
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                            Stunning Templates generated <br /> <span className="text-purple-600">in Seconds</span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Mockup 1: Portfolio */}
                        <div className="group relative pt-[15%] px-[5%] bg-gradient-to-b from-gray-100 to-gray-50 rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="bg-white rounded-t-xl shadow-lg border border-gray-200 overflow-hidden relative top-0 group-hover:-top-2 transition-all duration-500">
                                {/* Browser Header */}
                                <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                    <div className="ml-4 h-4 rounded-full bg-gray-200 w-32" />
                                </div>
                                {/* Content */}
                                <div className="p-4 space-y-4 h-64 bg-white">
                                    <div className="flex justify-between items-center">
                                        <div className="w-8 h-8 rounded bg-gray-900" />
                                        <div className="flex gap-2">
                                            <div className="w-12 h-2 rounded bg-gray-100" />
                                            <div className="w-12 h-2 rounded bg-gray-100" />
                                        </div>
                                    </div>
                                    <div className="h-32 rounded-lg bg-gray-100 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-transparent" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-4 w-2/3 bg-gray-100 rounded" />
                                        <div className="h-2 w-full bg-gray-50 rounded" />
                                        <div className="h-2 w-3/4 bg-gray-50 rounded" />
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-6 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <span className="font-bold text-gray-900">Modern Portfolio</span>
                            </div>
                        </div>

                        {/* Mockup 2: E-commerce */}
                        <div className="group relative pt-[15%] px-[5%] bg-gradient-to-b from-blue-50 to-white rounded-2xl border border-blue-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 lg:-mt-12 lg:mb-12">
                            <div className="bg-white rounded-t-xl shadow-lg border border-gray-200 overflow-hidden relative top-0 group-hover:-top-2 transition-all duration-500">
                                {/* Browser Header */}
                                <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                </div>
                                {/* Content */}
                                <div className="p-4 space-y-4 h-64 bg-white">
                                    <div className="flex gap-4">
                                        <div className="w-1/2 h-40 bg-blue-500 rounded-lg relative overflow-hidden">
                                            <div className="absolute top-2 right-2 bg-white rounded px-2 py-0.5 text-[8px] font-bold">SALE</div>
                                        </div>
                                        <div className="w-1/2 space-y-3">
                                            <div className="h-6 w-3/4 bg-gray-900 rounded" />
                                            <div className="h-4 w-1/2 bg-blue-500 rounded" />
                                            <div className="h-2 w-full bg-gray-100 rounded" />
                                            <div className="h-2 w-full bg-gray-100 rounded" />
                                            <div className="pt-2">
                                                <div className="h-8 w-full bg-gray-900 rounded" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-6 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <span className="font-bold text-blue-600">E-Commerce Store</span>
                            </div>
                        </div>

                        {/* Mockup 3: SaaS */}
                        <div className="group relative pt-[15%] px-[5%] bg-gradient-to-b from-purple-50 to-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="bg-white rounded-t-xl shadow-lg border border-gray-200 overflow-hidden relative top-0 group-hover:-top-2 transition-all duration-500">
                                {/* Browser Header */}
                                <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                </div>
                                {/* Content */}
                                <div className="p-4 space-y-4 h-64 bg-gray-900">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="w-6 h-6 rounded bg-purple-500" />
                                        <div className="flex gap-2 text-xs text-gray-400">
                                            <span>Dashboard</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="h-20 bg-gray-800 rounded-lg p-2 border border-gray-700">
                                            <div className="w-6 h-6 rounded-full bg-purple-500/20 mb-2" />
                                            <div className="h-2 w-12 bg-gray-600 rounded" />
                                        </div>
                                        <div className="h-20 bg-gray-800 rounded-lg p-2 border border-gray-700">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/20 mb-2" />
                                            <div className="h-2 w-12 bg-gray-600 rounded" />
                                        </div>
                                        <div className="col-span-2 h-20 bg-gray-800 rounded-lg p-2 border border-gray-700 mt-1" />
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-6 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <span className="font-bold text-purple-600">SaaS Dashboard</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
