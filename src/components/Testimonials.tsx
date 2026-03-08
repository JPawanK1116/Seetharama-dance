"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
    { quote: "The rigor and aesthetic precision taught here are unparalleled. It sets a global benchmark.", author: "Aanya Rao", role: "International Cohort" },
    { quote: "A curriculum built by a world record holder. The difference in methodology is immediately apparent.", author: "Neha S.", role: "Advanced Academy" },
    { quote: "The digital academy bridges continents, maintaining the discipline of a physical masterclass.", author: "Preeti M.", role: "NRI Batch, NYC" }
];

export const Testimonials = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 md:py-32 relative bg-[#0a0a0a] border-y border-[#111]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-maroon)_0%,_transparent_100%)] opacity-5 pointer-events-none" />

            <div className="container mx-auto px-6 max-w-4xl relative z-10">

                <div className="flex justify-center mb-10 md:mb-16">
                    <span className="w-12 h-[1px] bg-[#D4AF37]" />
                </div>

                <div className="relative min-h-[220px] md:min-h-[200px] flex items-center justify-center text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="absolute w-full"
                        >
                            <p className="text-xl md:text-3xl lg:text-4xl font-playfair text-white leading-relaxed mb-8 md:mb-10 px-4 drop-shadow-md">
                                "{testimonials[index].quote}"
                            </p>
                            <div className="flex flex-col items-center">
                                <span className="text-[#D4AF37] text-[10px] md:text-xs font-black tracking-[0.2em] uppercase mb-1">{testimonials[index].author}</span>
                                <span className="text-[#666] text-[9px] md:text-[10px] uppercase tracking-widest">{testimonials[index].role}</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center mt-12 md:mt-16 gap-3">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`h-[1px] transition-all duration-300 ${i === index ? 'bg-[#FFDF73] w-8 shadow-[0_0_10px_rgba(255,223,115,0.8)]' : 'bg-[#333] w-4 hover:bg-[#D4AF37]'}`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
