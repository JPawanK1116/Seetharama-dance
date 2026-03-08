"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const RecordSection = () => {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden flex items-center min-h-[50vh] bg-black">
            {/* Premium minimal background art */}
            <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent" />
            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#800020]/20 to-transparent hidden md:block" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl mx-auto glass-card border-none bg-transparent shadow-none"
                >
                    <motion.div
                        className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-8 md:mb-12 relative flex items-center justify-center glow-gold"
                        initial={{ rotate: -180, opacity: 0 }}
                        whileInView={{ rotate: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, type: "spring" }}
                    >
                        {/* Elegant simple seal */}
                        <div className="absolute inset-0 border border-[#D4AF37] rotate-45" />
                        <div className="absolute inset-0 border border-[#800020] opacity-50" />
                        <span className="font-playfair font-black text-[#D4AF37] text-xl md:text-2xl italic drop-shadow-[0_0_8px_rgba(212,175,55,1)]">S</span>
                    </motion.div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-playfair font-black text-white leading-tight mb-6 md:mb-8 text-shadow-sm">
                        The Pinnacle of <br className="hidden md:block" />
                        <span className="italic text-[#FFDF73] font-normal drop-shadow-[0_0_10px_rgba(255,223,115,0.4)]">Global Artistry</span>
                    </h2>

                    <p className="text-sm md:text-base lg:text-lg text-[#aaa] font-medium max-w-2xl mx-auto leading-relaxed md:leading-loose">
                        Recognized by <strong className="text-white font-bold border-b border-[#D4AF37] pb-0.5">Guinness World Records</strong> for endurance and mastery, redefining the international standard for classical choreography.
                    </p>

                    <motion.div
                        className="mt-10 md:mt-12"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <span className="inline-block border-t border-b border-[#800020]/50 py-3 px-8 text-[#D4AF37] text-[10px] md:text-xs font-black tracking-[0.3em] uppercase bg-[#800020]/5">
                            A Legacy Forged in Discipline
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
