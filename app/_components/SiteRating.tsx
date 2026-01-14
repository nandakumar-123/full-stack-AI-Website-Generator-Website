"use client";
import { Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

function SiteRating() {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [stats, setStats] = useState({ average: 0, count: 0 });
    const [hasRated, setHasRated] = useState(false);

    useEffect(() => {
        fetchRatings();
        // Check local storage to prevent immediate re-voting (basic client-side check)
        if (localStorage.getItem("hasRatedSite")) {
            setHasRated(true);
        }
    }, []);

    const fetchRatings = async () => {
        try {
            const res = await fetch("/api/rating");
            if (!res.ok) {
                const text = await res.text();
                console.error("API Error:", res.status, text);
                return;
            }
            const data = await res.json();
            setStats(data);
        } catch (error) {
            console.error("Failed to fetch ratings:", error);
        }
    };

    const handleRate = async (value: number) => {
        if (hasRated) return;

        setRating(value);
        try {
            const res = await fetch("/api/rating", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ rating: value }),
            });

            if (res.ok) {
                toast.success("Thanks for your feedback!");
                setHasRated(true);
                localStorage.setItem("hasRatedSite", "true");
                fetchRatings(); // Refresh stats
            } else {
                toast.error("Something went wrong.");
            }
        } catch (error) {
            toast.error("Network error.");
        }
    };

    return (
        <div className="flex flex-col items-center gap-2 mt-8 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm w-fit mx-auto animate-fadeIn">
            <h3 className="text-sm font-medium text-gray-300">Rate Your Experience</h3>

            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onMouseEnter={() => !hasRated && setHoverRating(star)}
                        onMouseLeave={() => !hasRated && setHoverRating(0)}
                        onClick={() => handleRate(star)}
                        disabled={hasRated}
                        className={`transition-all duration-200 ${hasRated ? 'cursor-default' : 'hover:scale-110 cursor-pointer'}`}
                    >
                        <Star
                            className={`w-6 h-6 ${(hoverRating || rating) >= star ? "fill-yellow-400 text-yellow-400 drop-shadow-glow" : "text-gray-600"}`}
                        />
                    </button>
                ))}
            </div>

            <div className="flex gap-2 text-xs text-gray-400 mt-1">
                <span className="font-bold text-white">{stats.average.toFixed(1)}</span>
                <span>/ 5</span>
                <span>•</span>
                <span>{stats.count} reviews</span>
            </div>

            <AnimatePresence>
                {hasRated && (
                    <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-green-400 font-medium"
                    >
                        Thanks for rating!
                    </motion.p>
                )}
            </AnimatePresence>
        </div>
    );
}

export default SiteRating;
