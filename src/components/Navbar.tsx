"use client";

import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const playfair = Playfair_Display({ subsets: ['latin'] });

export const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 top-0 bg-black/90 backdrop-blur-xl border-b border-[#D4AF37]/20 uppercase tracking-[0.2em] text-[10px] md:text-xs transition-all">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className={`text-white text-xl md:text-2xl font-black ${playfair.className}`}>
                    <span className="text-[#D4AF37]">S</span>EETHARAMA
                </Link>

                <div className="hidden md:flex gap-8 items-center font-bold">
                    <Link href="/about" className="text-[#ccc] hover:text-[#D4AF37] transition-colors">Legacy Profile</Link>
                    <Link href="/register" className="text-[#ccc] hover:text-[#D4AF37] transition-colors">Academy</Link>
                    <Link href="/contact" className="text-[#ccc] hover:text-[#D4AF37] transition-colors">Contact</Link>
                    <Link href="/register" className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 hover:bg-[#D4AF37] hover:text-black transition-colors">
                        Register Now
                    </Link>
                </div>

                <div className="md:hidden flex gap-4 items-center font-bold">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-[#D4AF37] focus:outline-none p-2 flex flex-col gap-1.5"
                    >
                        <span className={`w-5 h-[1px] bg-[#D4AF37] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                        <span className={`w-5 h-[1px] bg-[#D4AF37] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-5 h-[1px] bg-[#D4AF37] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 border-b border-[#D4AF37]/20 overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-6 gap-6 font-bold text-[10px] tracking-widest">
                            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-[#ccc] hover:text-[#D4AF37]">Legacy Profile</Link>
                            <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="text-[#ccc] hover:text-[#D4AF37]">Academy</Link>
                            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-[#ccc] hover:text-[#D4AF37]">Contact</Link>
                            <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="border border-[#D4AF37] text-[#D4AF37] px-8 py-2.5 mt-2">
                                Register Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
