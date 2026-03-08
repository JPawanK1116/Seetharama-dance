"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const classesData = [
    { title: "Foundation", desc: "Rigorous basics, posture training, and classical roots.", label: "Studio/Online" },
    { title: "Intermediate", desc: "Complex rhythm sequences and profound expression work.", label: "Studio/Online" },
    { title: "Advanced", desc: "Elite repertoire building and intense physical conditioning.", label: "Audition Only", premium: true },
    { title: "Global Batch", desc: "Tailored intensive sessions for our international community.", label: "Online" },
];

export const ClassesSection = () => {
    return (
        <section className="py-16 md:py-24 relative z-10 bg-[#050505] border-t border-[#111]">
            <div className="container mx-auto px-4 md:px-6 max-w-[1400px]">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-4 md:mb-0"
                    >
                        <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[8px] md:text-[10px] mb-2 md:mb-4 inline-block border-l-2 border-[#800020] pl-2 md:pl-3">Curriculum</span>
                        <h2 className="text-2xl md:text-5xl font-playfair font-black text-white">
                            Elite <span className="italic text-[#777] font-normal">Training</span>
                        </h2>
                    </motion.div>

                    <Link
                        href="/register"
                        className="text-[10px] md:text-xs font-black tracking-[0.2em] uppercase text-white border-b border-white pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
                    >
                        <motion.span
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            View Full Schedule →
                        </motion.span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-x-8 md:gap-y-12">
                    {classesData.map((cls, idx) => (
                        <motion.div
                            key={idx}
                            className="group relative flex flex-col border-t border-[#222] pt-6 transition-colors duration-300 hover:border-[#D4AF37]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <div className="flex justify-between items-center mb-3 md:mb-6">
                                <span className={`text-[7px] md:text-[9px] whitespace-nowrap font-bold tracking-[0.2em] uppercase py-1 px-2 border ${cls.premium ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5' : 'border-[#333] text-[#888]'}`}>
                                    {cls.label}
                                </span>
                                <span className="text-[#444] font-playfair text-lg md:text-2xl group-hover:text-[#D4AF37] transition-colors">0{idx + 1}</span>
                            </div>

                            <h3 className="text-lg md:text-2xl font-playfair font-bold text-white mb-2 md:mb-4 group-hover:text-[#D4AF37] transition-colors">{cls.title}</h3>
                            <p className="text-[10px] md:text-sm text-[#999] font-medium leading-relaxed mb-4 md:mb-8 flex-grow">
                                {cls.desc}
                            </p>

                            <Link href="/register" className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] hover:text-white transition-colors cursor-pointer w-fit">
                                <span>View Details</span>
                                <motion.span
                                    className="ml-2"
                                    initial={{ x: 0 }}
                                    whileHover={{ x: 5 }}
                                >
                                    →
                                </motion.span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
