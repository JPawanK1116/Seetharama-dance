"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const plans = [
    {
        name: "Foundation",
        price: "₹3,000",
        period: "/m",
        features: ["4 Masterclasses", "Core Technique", "Digital Library (7d)"],
        popular: false,
        cta: "Begin",
        href: "/register"
    },
    {
        name: "Elite Academy",
        price: "₹5,500",
        period: "/m",
        features: ["8 Masterclasses", "Direct Feedback", "Lifetime Archive", "Guinness Medley"],
        popular: true,
        cta: "Apply For Academy",
        href: "/register"
    },
    {
        name: "Global",
        price: "$150",
        period: "/m",
        features: ["Timezone Synced", "Private Mentorship", "Cultural Immersion"],
        popular: false,
        cta: "Inquire",
        href: "/contact"
    }
];

export const Pricing = () => {
    return (
        <section className="py-20 md:py-32 relative bg-[#050505]">
            <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
                <div className="flex flex-col items-center text-center mb-10 md:mb-24">
                    <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[8px] md:text-[10px] mb-3 md:mb-4 border border-[#D4AF37]/20 px-3 md:px-4 py-1 md:py-1.5 rounded-sm bg-[#D4AF37]/5">Admissions</span>
                    <h2 className="text-2xl md:text-5xl font-playfair font-black text-white">
                        Investment in <span className="italic text-[#888] font-normal">Excellence</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`relative flex flex-col p-6 md:p-10 transition-all duration-300 ${plan.popular
                                ? "bg-[#0a0a0a] border border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.15)] md:-translate-y-4"
                                : "bg-[#0a0a0a] border border-[#222] text-white hover:border-[#D4AF37]/30"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-3 md:px-4 py-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-[7px] md:text-[9px] font-black uppercase tracking-[0.2em] shadow-lg border border-[#FFDF73] whitespace-nowrap">
                                    Most Chosen
                                </div>
                            )}

                            <div className="mb-6 md:mb-12">
                                <h3 className={`text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-2 md:mb-4 ${plan.popular ? "text-[#D4AF37]" : "text-[#888]"}`}>
                                    {plan.name}
                                </h3>
                                <div className="flex items-start font-playfair">
                                    <span className="text-3xl md:text-5xl font-normal text-white">{plan.price}</span>
                                    <span className={`text-[10px] md:text-xs mt-1 md:mt-2 ml-1 ${plan.popular ? "text-[#D4AF37]" : "text-[#666]"}`}>{plan.period}</span>
                                </div>
                            </div>

                            <div className="flex-grow space-y-4 mb-10 md:mb-12">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center text-xs md:text-sm font-medium">
                                        <span className={`w-1 h-1 rounded-full mr-3 shrink-0 ${plan.popular ? "bg-[#D4AF37]" : "bg-[#800020]"}`} />
                                        <span className={`${plan.popular ? "text-[#E0E0E0]" : "text-[#aaa]"}`}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href={plan.href}
                                className={`w-full py-4 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 text-center block ${plan.popular
                                    ? "bg-[#D4AF37] text-black hover:bg-[#FFDF73] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                                    : "bg-transparent border border-white text-white hover:bg-white hover:text-black"
                                    }`}
                            >
                                {plan.cta}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
