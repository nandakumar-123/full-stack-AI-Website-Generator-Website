"use client";

import Header from "../_components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, User, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

function ContactUs() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target as HTMLFormElement);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                toast.success("Message sent successfully!");
                (e.target as HTMLFormElement).reset();
            } else {
                let errorMessage = "Failed to send message. Please try again.";
                try {
                    const result = await response.json();
                    if (result.error === 'RESEND_API_KEY is missing') {
                        errorMessage = "Configuration Error: RESEND_API_KEY is missing.";
                    } else if (result.error) {
                        errorMessage = typeof result.error === 'string' ? result.error : JSON.stringify(result.error);
                    }
                } catch (e) {
                    console.error("Failed to parse error response JSON:", e);
                }
                toast.error(errorMessage);
            }
        } catch (error) {
            console.error("Error sending email:", error);
            toast.error("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white overflow-x-hidden font-sans">
            <Header />

            {/* Background Elements */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-black/80 z-10" />
                <img
                    src="/contact-bg.png"
                    alt="Abstract Background"
                    className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
                />
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen animate-blob" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px] mix-blend-screen animate-blob animation-delay-2000" />
            </div>

            <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 relative"
                >
                    <div className="absolute left-0 top-0 hidden md:block">
                        <Link href="/">
                            <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white backdrop-blur-md gap-2 rounded-xl">
                                <ArrowLeft className="w-4 h-4" /> Back to Home
                            </Button>
                        </Link>
                    </div>

                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sm font-medium mb-4 text-purple-300">
                        <Sparkles className="w-4 h-4 inline mr-2 text-yellow-300" />
                        We're Here to Help
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 drop-shadow-2xl">
                        Let's Create Magic.
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-300 leading-relaxed font-light">
                        Got a question, proposal, or just want to say hello? Go ahead. We are all ears and ready to turn your ideas into reality.
                    </p>

                    {/* Mobile Back Button */}
                    <div className="mt-8 md:hidden">
                        <Link href="/">
                            <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white backdrop-blur-md gap-2 rounded-xl w-full">
                                <ArrowLeft className="w-4 h-4" /> Back to Home
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

                    {/* Contact Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-2">Get in Touch</h2>
                            <p className="text-gray-400 mb-10">Reach out directly via these channels.</p>

                            <div className="space-y-8">
                                <InfoItem icon={User} label="Name" value="Nandakumar A" />
                                <InfoItem icon={Mail} label="Email" value="nandakumaranandrajan@gmail.com" href="mailto:nandakumaranandrajan@gmail.com" />
                                <InfoItem icon={MapPin} label="Location" value="India" />

                                {/* Added Social Media Placeholders */}
                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-sm text-gray-400 mb-4">Connect with us</p>
                                    <div className="flex gap-4">
                                        <SocialLink href="#" label="LinkedIn" />
                                        <SocialLink href="#" label="Twitter" />
                                        <SocialLink href="#" label="Instagram" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social/Decor not strictly needed but adds balance */}
                        <div className="mt-8 relative z-10">
                            <p className="text-sm text-gray-500 italic">"Design is not just what it looks like and feels like. Design is how it works."</p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl h-full">
                            <h2 className="text-2xl font-bold mb-6 text-white">Send a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Your Name</label>
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="John Doe"
                                        required
                                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:bg-white/10 focus:ring-purple-500/20 transition-all h-12 rounded-xl"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        required
                                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:bg-white/10 focus:ring-purple-500/20 transition-all h-12 rounded-xl"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Message</label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="How can we help you?"
                                        required
                                        rows={5}
                                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:bg-white/10 focus:ring-purple-500/20 transition-all resize-none rounded-xl"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/20 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border-0 h-auto"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">Processing...</span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            Send Message <Send className="w-4 h-4" />
                                        </span>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

function InfoItem({ icon: Icon, label, value, href }: { icon: any, label: string, value: string, href?: string }) {
    const content = (
        <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-default group/item">
            <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl text-purple-400 group-hover/item:text-white group-hover/item:bg-gradient-to-br group-hover/item:from-purple-500 group-hover/item:to-blue-500 transition-all duration-300">
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
                <p className="text-lg font-medium text-white group-hover/item:text-purple-200 transition-colors">{value}</p>
            </div>
        </div>
    );

    return href ? (
        <a href={href} className="block no-underline">
            {content}
        </a>
    ) : content;
}

function SocialLink({ href, label }: { href: string, label: string }) {
    return (
        <a
            href={href}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300"
        >
            {label}
        </a>
    );
}

export default ContactUs;

