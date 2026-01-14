import React from "react";
import Header from "../_components/Header";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            <Header />
            <div className="max-w-4xl mx-auto px-6 py-12">
                <Link href="/">
                    <Button variant="ghost" className="mb-6 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-300">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Button>
                </Link>

                <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600">Terms of Service</h1>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Last Updated: {new Date().toLocaleDateString()}
                    </p>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">1. Acceptance of Terms</h2>
                        <p className="text-gray-700 dark:text-gray-300">
                            By accessing or using our AI Image Generator, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">2. Usage Limits</h2>
                        <p className="text-gray-700 dark:text-gray-300">
                            Free tier users are limited to <strong>3 generated images per day</strong>. This limit resets daily at midnight UTC. Attempting to bypass these limits may result in account suspension.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">3. Content Policy</h2>
                        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                            <li>You agree not to use the service to generate harmful, illegal, or sexually explicit content.</li>
                            <li>You retain ownership of the images you generate, subject to the terms of the AI model provider (Google Gemini).</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
