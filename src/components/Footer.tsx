"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className="bg-[#050505] text-white pt-20 pb-10 relative z-20 border-t-2 border-[#D4AF37]">
            <div className="container mx-auto px-6 max-w-[1400px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 md:mb-24">

                    <div className="lg:col-span-2">
                        <span className="text-[#D4AF37] font-playfair text-3xl italic mb-6 block text-shadow-sm border border-[#D4AF37]/20 w-12 h-12 flex items-center justify-center rounded-full bg-[#D4AF37]/5">S</span>
                        <p className="font-playfair text-xl md:text-2xl text-white font-normal mb-8 max-w-sm leading-tight text-shadow-sm">
                            Preserving tradition. <br /> Forging excellence.
                        </p>
                        <p className="text-xs font-medium leading-loose max-w-sm text-[#999]">
                            The international digital academy led by Guinness World Record Holding Choreographer Seetharama.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#666] mb-6 border-b border-[#222] pb-2 inline-block">Directory</h4>
                        <ul className="space-y-4">
                            <li><Link href="/register" className="hover:text-[#D4AF37] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc]">Academy Programs</Link></li>
                            <li><Link href="/" className="hover:text-[#D4AF37] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc]">Masterpieces</Link></li>
                            <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc]">Legacy Profile</Link></li>
                            <li><Link href="/contact" className="hover:text-[#D4AF37] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc]">Contact Studio</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#666] mb-6 border-b border-[#222] pb-2 inline-block">Social</h4>
                        <ul className="space-y-4">
                            <li><a href="https://www.instagram.com/seetharamachoreographer/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFDF73] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc] flex items-center gap-3">Instagram ↗</a></li>
                            <li><a href="https://www.youtube.com/@seetharama_choreographer" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFDF73] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc] flex items-center gap-3">YouTube ↗</a></li>
                            <li><a href="#" className="hover:text-[#FFDF73] transition-colors text-xs font-bold uppercase tracking-widest text-[#ccc] flex items-center gap-3">Facebook ↗</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#222] flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
                    <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#666] text-center md:text-left">
                        &copy; {new Date().getFullYear()} Seetharama Choreographer. All rights reserved.
                    </span>
                    <p className="text-[9px] font-black tracking-[0.3em] uppercase text-[#666]">
                        Platform by <a href="#" className="text-[#999] hover:text-[#D4AF37] transition-colors">CrawlUP</a>
                    </p>
                </div>
            </div>

            {/* Premium minimal WhatsApp Action - Only visible on desktop here, mobile fixed below */}
            <motion.a
                href="https://wa.me/yournumber"
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex fixed bottom-8 right-8 z-50 bg-[#cFA856] text-black hover:bg-white hover:text-black transition-colors px-6 py-3 items-center gap-3 shadow-[0_0_20px_rgba(212,175,55,0.3)] cursor-pointer font-bold text-[10px] tracking-[0.2em] uppercase rounded-sm"
                aria-label="Contact on WhatsApp"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                    <path d="M12.031 2.019c-5.466 0-9.914 4.455-9.914 9.932 0 1.944.516 3.84 1.488 5.517L2 22l4.646-1.528c1.615.908 3.447 1.391 5.378 1.391 5.467 0 9.914-4.455 9.914-9.931s-4.447-9.913-9.907-9.913zm0 18.232c-1.636 0-3.238-.426-4.654-1.233l-.334-.191-3.457 1.137 1.155-3.376-.21-.322c-.888-1.365-1.357-2.955-1.357-4.625 0-4.665 3.791-8.461 8.857-8.461s8.857 3.796 8.857 8.461S17.097 20.251 12.031 20.251zm4.846-6.619c-.266-.134-1.572-.777-1.815-.867-.244-.089-.422-.134-.599.134-.178.267-.685.867-.84.1.045-.155.089-.422-.089-1.353-.889zm-4.322 1.961c-1.358-.689-2.311-2.062-2.381-2.152-.07-.091-.569-.757-.569-1.442 0-.686.353-1.025.474-1.161.121-.137.266-.171.355-.171.089 0 .178.001.256.004.085.004.195-.033.298.22.103.255.353.864.385.932.033.069.055.148.01.237-.044.09-.066.144-.155.244-.088.1-.174.22-.255.304-.089.091-.182.193-.081.367.103.175.46.753.984 1.218.675.6 1.401.819 1.594.908.193.09.308.077.422-.036.114-.114.492-.572.626-.768.134-.196.266-.164.422-.104.155.059.983.464 1.152.548.168.085.281.127.322.203.041.077.041.446-.145.938-.182.477-1.072.932-1.472.966-.381.033-.865.228-2.618-.495z" />
                </svg>
                Inquire
            </motion.a>

            {/* Sharp minimal mobile sticky CTA */}
            <div className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-[#0A0A0A] border-t border-[#222] p-4">
                <Link href="/register" className="block w-full py-4 bg-[#D4AF37] text-black text-[10px] font-black tracking-[0.2em] uppercase text-center transition-colors shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:bg-[#FFDF73] inset-0">
                    Book Academy Slot
                </Link>
            </div>
        </footer>
    );
};
