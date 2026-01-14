"use client";

import React, { useEffect, useState } from "react";
import Header from "../_components/Header";
import Footer from "../_components/Footer";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import RemixButton from "../view/[projectId]/_components/RemixButton";

export default function Showcase() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch('/api/showcase');
                const data = await response.json();
                if (Array.isArray(data)) {
                    setProjects(data);
                }
            } catch (error) {
                console.error("Failed to fetch showcase projects", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const getRandomColor = (id: string) => {
        const colors = [
            "from-pink-500 to-rose-500",
            "from-blue-500 to-cyan-500",
            "from-purple-500 to-indigo-500",
            "from-emerald-500 to-teal-500",
            "from-orange-500 to-amber-500",
            "from-red-500 to-orange-500",
            "from-violet-500 to-fuchsia-500"
        ];
        // Consistent random color based on ID length or char code
        const index = id.charCodeAt(0) % colors.length;
        return colors[index];
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Built with AI
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Explore what's possible. All these examples were generated using our AI Website Builder.
                    </p>
                </div>

                {loading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div key={n} className="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
                                {/* Preview Image Placeholder */}
                                <div className={`h-48 w-full bg-gradient-to-br ${getRandomColor(project.projectId)} flex items-center justify-center relative overflow-hidden`}>

                                    <span className="text-white font-bold opacity-30 text-6xl select-none transform group-hover:scale-110 transition-transform duration-500">AI</span>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">Project</span>
                                            <h3 className="text-xl font-bold text-gray-900 mt-2 line-clamp-1 group-hover:text-blue-600 transition-colors" title={project.name}>
                                                {project.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 mb-6 text-sm line-clamp-3 flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 mb-4">
                                        <span>By: {project.createdBy?.split('@')[0] || "User"}</span>
                                        <span>{new Date(project.createdOn).toLocaleDateString()}</span>
                                    </div>

                                    <div className="flex gap-2 w-full mt-auto">
                                        <a href={`/view/${project.projectId}`} target="_blank" rel="noopener noreferrer" className="flex-1">
                                            <Button variant="outline" className="w-full flex items-center gap-2 group-hover:border-blue-200 group-hover:bg-blue-50">
                                                View <ExternalLink className="w-4 h-4" />
                                            </Button>
                                        </a>
                                        <div className="flex-1">
                                            <RemixButton projectId={project.projectId} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-20 text-center bg-gray-900 rounded-3xl p-12 text-white">
                    <h2 className="text-3xl font-bold mb-4">Want to see your site here?</h2>
                    <p className="text-gray-400 mb-8 max-w-lg mx-auto">Start building today and share your creation with the world.</p>
                    <a href="/workspace">
                        <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">Start Building Now</Button>
                    </a>
                </div>
            </main>

            <Footer />
        </div>
    );
}
