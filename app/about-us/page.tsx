"use client";

import Header from "../_components/Header";
import Footer from "../_components/Footer";
import Image from "next/image";

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <main className="max-w-4xl mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
                        About AI Website Builder
                    </h1>
                    <p className="text-xl text-gray-600">
                        Revolutionizing web development with the power of Artificial Intelligence.
                    </p>
                </div>

                <div className="space-y-16">
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            We believe that everyone should have the power to create beautiful, functional websites without needing to learn complex coding languages. Our mission is to democratize web design by providing an intuitive, AI-powered platform that turns ideas into reality in seconds.
                        </p>
                    </section>

                    <section className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
                            {/* Placeholder for team image */}
                            <div className="flex items-center justify-center h-full text-gray-400">Team Image Placeholder</div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Founded by Nandakumar A, we are a passionate team of developers and designers dedicated to pushing the boundaries of what is possible with AI.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                We combine cutting-edge machine learning models with modern web frameworks to deliver high-quality code that is both robust and easy to maintain.
                            </p>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
