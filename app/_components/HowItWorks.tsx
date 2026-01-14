
import { MessageSquare, Cpu, Rocket } from 'lucide-react';

const steps = [
    {
        icon: MessageSquare,
        title: '1. Describe Your Vision',
        description: 'Enter a simple text prompt describing your landing page, dashboard, or app. The more details, the better.'
    },
    {
        icon: Cpu,
        title: '2. AI Generates Code',
        description: 'Our engine instantly writes clean, production-ready React, Next.js, and Tailwind CSS code for you.'
    },
    {
        icon: Rocket,
        title: '3. Export & Deploy',
        description: 'Preview your live site, then export the full source code to GitHub or deploy directly to the web.'
    }
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-lg text-gray-600">
                        From prompt to production in three simple steps.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line for Desktop */}
                    <div className="hidden md:block absolute top-[4.5rem] left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10 overflow-hidden">
                        <div className="w-full h-full bg-blue-500/50 animate-shimmer-slide origin-left" />
                    </div>

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-white rounded-full shadow-lg border-4 border-white flex items-center justify-center mb-8 relative z-10">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                                    <step.icon className="w-10 h-10" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">{step.title}</h3>
                            <p className="text-gray-600 max-w-xs">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
