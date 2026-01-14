"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyPlus, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";

interface Props {
    projectId: string;
}

export default function RemixButton({ projectId }: Props) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleRemix = async () => {
        setLoading(true);
        try {
            const response = await axios.post("/api/project/remix", {
                projectId,
            });

            const { projectId: newProjectId } = response.data;

            toast.success("Project Remixed! Redirecting...");
            router.push(`/playground/${newProjectId}`);
        } catch (error: any) {
            console.error("Remix failed:", error);
            if (error.response && error.response.status === 401) {
                toast.error("Please sign in to remix");
                // Optionally redirect to sign-in
                router.push("/sign-in");
                return;
            }
            toast.error("Failed to remix project");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            onClick={handleRemix}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
        >
            {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <CopyPlus className="mr-2 h-4 w-4" />
            )}
            Remix This Framework
        </Button>
    );
}
