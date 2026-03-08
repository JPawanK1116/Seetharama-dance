"use client";

import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';

const CountUp = ({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            let startTime: number | null = null;
            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
                setCount(Math.floor(progress * end));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

export const Stats = () => {
    // Define stats data for easier mapping
    const statsData = [
        { number: 700, suffix: "K+", label: "Subscribers" },
        { number: 25, suffix: "K+", label: "IG Followers" },
        { number: 1, suffix: "", label: "Guinness Record", isCenterpiece: true },
        { number: 10, suffix: "+", label: "TV Shows" },
        { number: 5, suffix: "+", label: "Film Appearances" },
    ];

    return (
        <section className="py-10 md:py-20 relative z-20 bg-black/50 shadow-2xl my-8 md:my-16 border-y border-[#1a1a1a]">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />

            {/* Premium subtle maroon highlights */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#800020]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 md:gap-8 lg:gap-12">
                    {statsData.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            className={`flex flex-col items-center justify-center text-center group ${stat.isCenterpiece ? 'col-span-2 md:col-span-1 lg:col-span-1 relative py-6' : ''}`}
                            whileHover={{ y: -5 }}
                        >
                            {stat.isCenterpiece && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] md:w-[150px] md:h-[150px] border border-[#D4AF37]/30 rounded-full rotate-45 shadow-[0_0_20px_rgba(212,175,55,0.1)]" />
                            )}
                            <div className={`${stat.isCenterpiece ? 'text-4xl md:text-5xl lg:text-6xl text-[#D4AF37] drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]' : 'text-3xl md:text-4xl lg:text-5xl text-white text-shadow-sm'} font-playfair font-normal mb-3 relative z-10`}>
                                <CountUp end={stat.number} suffix={stat.suffix} />
                            </div>
                            <div className={`text-[9px] md:text-[10px] uppercase tracking-[0.25em] font-bold relative z-10 transition-colors ${stat.isCenterpiece ? 'text-white' : 'text-[#D4AF37]/80 group-hover:text-[#D4AF37]'}`}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
