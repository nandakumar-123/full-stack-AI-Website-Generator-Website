
import Link from 'next/link';
import Image from 'next/image';
import { Twitter, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Image src="/logo.svg" alt="logo" width={30} height={30} />
                            <span className="font-bold text-xl">AI Builder</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Empowering developers and designers to build the web faster with Artificial Intelligence.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link href="/workspace" className="hover:text-blue-600 transition-colors">Workspace</Link></li>
                            <li><Link href="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
                            <li><Link href="/#features" className="hover:text-blue-600 transition-colors">Features</Link></li>
                            <li><Link href="/showcase" className="hover:text-blue-600 transition-colors">Showcase</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link href="/contact-us" className="hover:text-blue-600 transition-colors">Contact Us</Link></li>
                            <li><Link href="/about-us" className="hover:text-blue-600 transition-colors">About</Link></li>
                            <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                            <li><Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><Github size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-blue-700 transition-colors"><Linkedin size={20} /></a>
                            <a href="mailto:hello@aibuilder.com" className="text-gray-400 hover:text-red-500 transition-colors"><Mail size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} AI Website Builder. All rights reserved.
                    </p>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                        Made with <span className="text-red-500">♥</span> by Nandakumar A
                    </p>
                </div>
            </div>
        </footer>
    );
}
