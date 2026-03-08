"use client";

import React from 'react';
import { useCuratedVideos } from '@/hooks/useCuratedVideos';
import { VideoCard } from './VideoCard';
import { motion } from 'framer-motion';

export const VideoGallery = () => {
    const { youtubeVideos, instagramReels, loading } = useCuratedVideos();

    if (loading) {
        return (
            <section className="py-24 min-h-[50vh] flex items-center justify-center bg-transparent">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                    <p className="mt-6 text-white tracking-[0.2em] uppercase text-[10px] font-bold">Curating Gallery...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 md:py-24 relative z-10 bg-transparent">
            <div className="container mx-auto px-4 md:px-6 max-w-[1400px] relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 md:mb-24"
                >
                    <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[10px] inline-block mb-4 border-b border-[#D4AF37]/30 pb-1">
                        Repertoire
                    </span>
                    <h2 className="text-3xl md:text-5xl font-playfair font-black text-white tracking-wide">
                        Masterpiece Performances
                    </h2>
                </motion.div>

                {/* Both YouTube & Instagram sections now use a uniform 9:16 layout structure */}
                {/* YouTube Section */}
                <div className="mb-20 md:mb-32">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12 border-b border-[#333] pb-4">
                        <h3 className="text-xl md:text-2xl text-white font-playfair font-bold tracking-wider mb-4 md:mb-0">
                            Choreography Exclusives
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF37]">YouTube</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {youtubeVideos.slice(0, 4).map((video, idx) => ( // Limiting to 4 for balanced layout
                            <motion.div
                                key={video.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="aspect-[9/16] w-full"
                            >
                                <VideoCard
                                    id={video.id}
                                    title={video.title}
                                    thumbnailUrl={video.thumbnailUrl}
                                    viewCount={video.viewCount}
                                    platform="youtube"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Instagram Section */}
                <div>
                    <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12 border-b border-[#333] pb-4">
                        <h3 className="text-xl md:text-2xl text-white font-playfair font-bold tracking-wider mb-4 md:mb-0">
                            Short-Form Mastery
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#800020] bg-[#800020]/10 px-3 py-1 border border-[#800020]/30 rounded-sm">Instagram</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {instagramReels.map((reel, idx) => (
                            <motion.div
                                key={`${reel.id}-${idx}`}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="aspect-[9/16] w-full"
                            >
                                <VideoCard
                                    id={reel.id}
                                    title={reel.title}
                                    thumbnailUrl={reel.thumbnailUrl}
                                    viewCount={reel.viewCount}
                                    platform="instagram"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
