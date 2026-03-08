"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-[90vh] md:min-h-screen w-full overflow-hidden flex items-center pt-24 pb-8 lg:pt-0 lg:pb-0 bg-transparent">

            {/* Premium Minimalist Accents */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#800020]/10 to-transparent pointer-events-none" />

            {/* Main Container */}
            <div className="container mx-auto px-5 md:px-12 flex flex-col-reverse lg:flex-row items-center justify-between z-10 gap-6 lg:gap-0">

                {/* Left/Bottom: Text Content */}
                <motion.div
                    className="w-full lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left z-20"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ opacity: opacity as unknown as number }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <span className="text-[#D4AF37] uppercase tracking-[0.3em] md:tracking-[0.4em] text-[8px] md:text-xs font-bold mb-3 md:mb-6 block border-l border-[#D4AF37] pl-2 md:pl-3 ml-[-10px] md:ml-[-14px] lg:ml-0 text-left w-full lg:w-auto mx-auto lg:mx-0">
                            International Dance Academy
                        </span>
                        <h1 className="font-playfair text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-4 md:mb-8">
                            The Epitome of <br />
                            <span className="text-gradient-gold italic opacity-90">Classical Artistry</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        className="text-[11px] sm:text-sm md:text-base lg:text-lg text-slate-300 max-w-lg mb-6 md:mb-12 font-medium leading-relaxed opacity-80 md:opacity-100"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        Guided by <strong className="text-white font-bold border-b border-[#D4AF37]/50 pb-0.5">Seetharama</strong>, Guinness World Record Holder. Experience unparalleled precision and tradition.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto mt-4 md:mt-0"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        <Link href="/register" className="px-6 md:px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-[9px] md:text-xs font-black uppercase tracking-[0.2em] rounded-sm hover:from-[#FFDF73] hover:to-[#D4AF37] transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] w-full sm:w-auto text-center border-0">
                            Apply for Academy
                        </Link>
                        <Link href="/about" className="px-6 md:px-8 py-3.5 bg-transparent border border-[#D4AF37]/40 text-[#D4AF37] text-[9px] md:text-xs font-black uppercase tracking-[0.2em] rounded-sm hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors duration-300 w-full sm:w-auto text-center">
                            Discover Legacy
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right/Top: Portrait Image */}
                <motion.div
                    className="w-full xl:w-1/2 flex justify-center lg:justify-end relative mt-2 md:mt-8 lg:mt-0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{ y }}
                >
                    {/* Aesthetic geometric frame */}
                    <div className="absolute top-2 right-2 md:top-8 md:-right-8 w-[180px] sm:w-[250px] md:w-[400px] lg:w-[450px] h-[250px] sm:h-[350px] md:h-[550px] lg:h-[650px] border border-[#D4AF37]/30 -z-10" />

                    <div className="relative w-[180px] sm:w-[250px] md:w-[400px] lg:w-[450px] h-[250px] sm:h-[350px] md:h-[550px] lg:h-[650px] shadow-2xl shadow-[#D4AF37]/10 z-10 bg-black">
                        {/* Using the provided user image as the hero image */}
                        <Image
                            src="/images/seetha.jpg"
                            alt="Seetharama Classical Dance Performance"
                            fill
                            priority
                            className="object-cover opacity-90 hover:opacity-100 transition-all duration-700"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {/* Subtle premium gradient overlay to ensure text readability if needed */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
