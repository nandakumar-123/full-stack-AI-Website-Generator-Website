"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Copy, RefreshCcw, History, Star } from 'lucide-react';
import { toast } from 'sonner';

interface PromptLibraryProps {
    onSelect: (item: ImageHistory) => void;
}

interface ImageHistory {
    id: number;
    imageUrl: string;
    prompt: string;
    model: string;
    createdOn: string;
}

export const PromptLibrary = ({ onSelect }: PromptLibraryProps) => {
    const [history, setHistory] = useState<ImageHistory[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const res = await axios.get('/api/images');
            if (Array.isArray(res.data)) {
                setHistory(res.data);
            }
        } catch (e) {
            console.error(e);
            toast.error("Failed to load history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <div className="h-full flex flex-col bg-black/20">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-lg font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    Library
                </h3>
                <Button variant="ghost" size="icon" onClick={fetchHistory} className="h-8 w-8 hover:bg-white/10 text-gray-400">
                    <RefreshCcw className="w-4 h-4" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
                    </div>
                ) : history.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        <History className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No generation history yet</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3">
                        {history.map((item) => (
                            <div
                                key={item.id}
                                className="group relative aspect-square bg-black/40 border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all cursor-pointer hover:shadow-lg hover:shadow-purple-500/10"
                                onClick={() => onSelect(item)}
                            >
                                <img
                                    src={item.imageUrl}
                                    alt={item.prompt}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                {/* Optional: Subtle hover effect indicating clickability without text/buttons as requested */}
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
