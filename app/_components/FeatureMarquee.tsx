"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Smartphone, Globe, Code, Layout } from 'lucide-react';

const features = [
    { name: "React 19", icon: Code },
    { name: "Next.js 15", icon: Globe },
    { name: "Tailwind CSS", icon: Layout },
    { name: "TypeScript", icon: Shield },
    { name: "Shadcn UI", icon: Zap },
    { name: "Framer Motion", icon: Smartphone },
];



// FeatureMarquee Component
function FeatureMarquee() {
    return (
        <div className="py-10 bg-gray-50 overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

            <div className="flex overflow-hidden">
                <motion.div
                    className="flex gap-8 py-4 pr-8"
                    animate={{ x: "-50%" }}
                    transition={{
                        ease: "linear",
                        duration: 30,
                        repeat: Infinity
                    }}
                    style={{ width: "fit-content", display: "flex" }}
                >
                    {[...features, ...features, ...features, ...features].map((feature, i) => ( // 4x duplication to fill wide screens safely
                        <div
                            key={i}
                            className={`
                                flex-shrink-0 flex items-center gap-3 px-6 py-3 rounded-full 
                                bg-white
                                text-gray-800 shadow-sm transform hover:scale-105 transition-all duration-300 cursor-default
                                border border-gray-200
                            `}
                        >
                            <feature.icon className="w-5 h-5 text-blue-600" />
                            <span className="font-bold text-sm uppercase tracking-wider">{feature.name}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}

export default FeatureMarquee;
