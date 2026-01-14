"use client";
import React, { useEffect, useState } from "react";
import Header from "../_components/Header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, Download, ExternalLink, Loader2, ImageIcon, Edit } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface GeneratedImage {
    id: number;
    imageUrl: string;
    prompt: string;
    model: string;
    createdOn: string;
}

export default function GalleryPage() {
    const [images, setImages] = useState<GeneratedImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const res = await axios.get("/api/images");
            setImages(res.data);
        } catch (error) {
            console.error("Failed to fetch images", error);
            toast.error("Failed to load gallery");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this image? This cannot be undone.")) return;

        setDeletingId(id);
        try {
            await axios.delete("/api/images", { data: { id } });
            setImages(prev => prev.filter(img => img.id !== id));
            toast.success("Image deleted");
        } catch (error) {
            console.error("Failed to delete image", error);
            toast.error("Failed to delete image");
        } finally {
            setDeletingId(null);
        }
    };

    const handleEdit = (img: GeneratedImage) => {
        // Save state to localStorage for the generator to pick up
        const cleanupState = {
            generatedImage: img.imageUrl,
            originalImage: img.imageUrl,
            prompt: img.prompt,
            filters: { brightness: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0 },
            transform: { rotate: 0, flipH: false, flipV: false },
            imageMetadata: {
                prompt: img.prompt,
                date: new Date(img.createdOn).toLocaleString(),
                model: img.model
            }
        };
        localStorage.setItem("AI_IMAGE_GEN_STATE", JSON.stringify(cleanupState));
        router.push("/image-generator");
        toast.success("Image loaded into editor!");
    };

    const handleDownload = (imageUrl: string, id: number) => {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `generated-image-${id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            <Header />
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div className="mb-4 md:mb-0">
                        <Link href="/image-generator">
                            <Button variant="ghost" className="mb-2 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-300">
                                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Image Generator
                            </Button>
                        </Link>
                        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600">
                            My Gallery
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">
                            A collection of your AI-generated masterpieces.
                        </p>
                    </div>
                    <Link href="/image-generator">
                        <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white">
                            <ImageIcon className="w-4 h-4 mr-2" /> Create New
                        </Button>
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    </div>
                ) : images.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
                        <ImageIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No images yet</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Start generating amazing AI art to populate your gallery!</p>
                        <Link href="/image-generator">
                            <Button variant="outline" className="dark:border-gray-700 dark:text-gray-300">Go to Generator</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {images.map((img) => (
                            <div key={img.id} className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800">
                                <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                                    <img
                                        src={img.imageUrl}
                                        alt={img.prompt}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">

                                        <Button
                                            size="icon"
                                            variant="secondary"
                                            className="rounded-full bg-purple-600/80 hover:bg-purple-700 text-white border-0 backdrop-blur-sm"
                                            onClick={() => handleEdit(img)}
                                            title="Edit in Generator"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Button>

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button size="icon" variant="secondary" className="rounded-full bg-white/20 hover:bg-white/40 text-white border-0 backdrop-blur-sm">
                                                    <ExternalLink className="w-5 h-5" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-0 shadow-none overflow-hidden flex flex-col items-center justify-center h-auto max-h-[90vh]">
                                                <DialogTitle className="sr-only">Image Preview</DialogTitle>
                                                <div className="relative rounded-lg overflow-hidden bg-white dark:bg-gray-900 shadow-2xl">
                                                    <img src={img.imageUrl} alt={img.prompt} className="max-w-full max-h-[80vh] w-auto h-auto object-contain block" />
                                                    <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                                                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Prompt</p>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{img.prompt}</p>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>

                                        <Button
                                            size="icon"
                                            variant="secondary"
                                            className="rounded-full bg-white/20 hover:bg-white/40 text-white border-0 backdrop-blur-sm"
                                            onClick={() => handleDownload(img.imageUrl, img.id)}
                                        >
                                            <Download className="w-5 h-5" />
                                        </Button>

                                        <Button
                                            size="icon"
                                            variant="secondary"
                                            className="rounded-full bg-red-500/80 hover:bg-red-600 text-white border-0 backdrop-blur-sm"
                                            onClick={() => handleDelete(img.id)}
                                            disabled={deletingId === img.id}
                                        >
                                            {deletingId === img.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                                        </Button>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2" title={img.prompt}>
                                        {img.prompt}
                                    </p>
                                    <div className="flex justify-between items-center text-xs text-gray-400">
                                        <span>{new Date(img.createdOn).toLocaleDateString()}</span>
                                        <span>{img.model.replace("Gemini ", "")}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
