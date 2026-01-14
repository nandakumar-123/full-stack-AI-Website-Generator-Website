"use client";
import React from 'react';
import { PricingTable } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import { Sparkles, MessagesSquare } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dark } from '@clerk/themes';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const PricingPage = () => {
    return (
        <div className="min-h-screen w-full bg-slate-950 relative flex flex-col items-center font-sans selection:bg-purple-500/30">

            {/* Background Container for Overflow Handling */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Background with Grid and Blobs */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>

                <div className="absolute top-0 left-0 w-full h-full z-0">
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            repeatType: "reverse"
                        }}
                        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[120px]"
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            repeatType: "reverse",
                            delay: 1
                        }}
                        className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px]"
                    />
                </div>
            </div>

            {/* Navbar / Back Button */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-7xl mx-auto p-6 z-50 flex justify-between items-center"
            >
                <Link href="/" className="group inline-flex items-center text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Home
                </Link>
            </motion.div>

            <div className="relative w-full max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 max-w-3xl"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="inline-flex items-center px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-8 backdrop-blur-md shadow-lg shadow-purple-900/20"
                    >
                        <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                        Unlock Pro Features
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
                        Simple Pricing, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-gradient-x">
                            Unlimited Possibilities
                        </span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Professional features for serious builders. Upgrade now to access advanced AI models and remove all limitations.
                    </p>
                </motion.div>

                {/* Pricing Table Wrap */}
                <div
                    className="w-full flex justify-center mb-24"
                >
                    <div className="relative group w-full max-w-5xl">
                        {/* Gradient Glow */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>

                        {/* Card Background Layer - Separated to avoid stacking context issues for Modal */}
                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl ring-1 ring-white/5 pointer-events-none"></div>

                        {/* Content Layer - No filters/transforms here */}
                        <div className="relative p-6 md:p-10">
                            <PricingTable appearance={{
                                baseTheme: dark,
                                variables: {
                                    colorPrimary: '#9333ea',
                                    colorBackground: 'transparent',
                                    colorText: 'white',
                                    fontFamily: 'inherit',
                                    borderRadius: '0.75rem'
                                },
                                elements: {
                                    card: 'bg-transparent shadow-none border-none',
                                    headerTitle: 'text-3xl font-bold text-white',
                                    headerSubtitle: 'text-slate-400 text-base',
                                    featuresListItem: 'text-slate-300 text-sm',
                                    pricingProfileButton: 'bg-white text-black hover:bg-slate-200 transition-colors'
                                }
                            }} />
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-3xl mb-24"
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
                        <p className="text-slate-400">Everything you need to know about our plans.</p>
                    </div>

                    <Accordion type="single" collapsible className="w-full space-y-4">
                        <AccordionItem value="item-1" className="border border-white/10 rounded-lg px-4 bg-white/5 data-[state=open]:bg-white/10 transition-colors">
                            <AccordionTrigger className="text-white hover:no-underline hover:text-purple-300">What's included in the Pro plan?</AccordionTrigger>
                            <AccordionContent className="text-slate-400">
                                The Pro plan includes unlimited AI generations, access to GPT-4o, priority support, and the ability to export your code to React/Next.js projects.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2" className="border border-white/10 rounded-lg px-4 bg-white/5 data-[state=open]:bg-white/10 transition-colors">
                            <AccordionTrigger className="text-white hover:no-underline hover:text-purple-300">Can I cancel anytime?</AccordionTrigger>
                            <AccordionContent className="text-slate-400">
                                Yes! You can cancel your subscription at any time. Your access will continue until the end of your current billing period.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3" className="border border-white/10 rounded-lg px-4 bg-white/5 data-[state=open]:bg-white/10 transition-colors">
                            <AccordionTrigger className="text-white hover:no-underline hover:text-purple-300">Do you offer refunds?</AccordionTrigger>
                            <AccordionContent className="text-slate-400">
                                We offer a 7-day money-back guarantee if you're not satisfied with the generated results.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </motion.div>

                {/* Footer Contact */}
                <div className="text-center pb-10">
                    <p className="text-slate-500 mb-4">Still have questions?</p>
                    <Link href="/contact-us">
                        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-white hover:text-black transition-all">
                            <MessagesSquare className="w-4 h-4 mr-2" /> Contact Support
                        </Button>
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default PricingPage;
