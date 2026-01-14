import React from "react";
import Header from "../_components/Header";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            <Header />
            <div className="max-w-4xl mx-auto px-6 py-12">
                <Link href="/">
                    <Button variant="ghost" className="mb-6 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-300">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Button>
                </Link>

                <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Privacy Policy</h1>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Effective Date: {new Date().toLocaleDateString()}
                    </p>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">1. Information We Collect</h2>
                        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                            <li><strong>Account Information:</strong> When you sign up, we collect your name and email address via our authentication provider (Clerk).</li>
                            <li><strong>Usage Data:</strong> We track the number of images you generate daily to enforce usage limits.</li>
                            <li><strong>Generated Content:</strong> We store the prompts you use to generate images. We do not permanently store the generated images themselves on our servers; they are generated on-demand and delivered to you.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">2. How We Use Your Information</h2>
                        <p className="text-gray-700 dark:text-gray-300">
                            We use your information to provide the AI image generation service, authentication, and to ensure fair usage of our resources. We do not sell your personal data to third parties.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">3. AI Service Providers</h2>
                        <p className="text-gray-700 dark:text-gray-300">
                            We use Google's Gemini API for image generation. Your prompts are sent to Google for processing. Please review Google's Privacy Policy to understand how they handle data processed by their AI models.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
