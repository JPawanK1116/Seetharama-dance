"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoId: string;
    viewCount: string;
    platform: 'youtube' | 'instagram';
    originalUrl: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
    isOpen,
    onClose,
    videoId,
    viewCount,
    platform,
    originalUrl
}) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    {/* Close Area / Button */}
                    <button
                        className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-2 text-white/50 transition-all hover:text-[#D4AF37]"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        <span className="text-[10px] uppercase tracking-[0.2em] md:mr-2 hidden md:inline-block border-b border-transparent hover:border-[#D4AF37] pb-1">Close</span>
                        <X size={28} className="md:hidden" />
                    </button>

                    <motion.div
                        className={`relative w-full ${platform === 'instagram' ? 'max-w-md' : 'max-w-5xl'} bg-transparent flex flex-col items-center`}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* 9:16 Aspect Ratio Enforced Container for all views to match the aesthetic requested */}
                        <div className={`relative w-full max-h-[85vh] overflow-hidden bg-black border border-[#333] shadow-2xl shadow-[#D4AF37]/5 ${platform === 'instagram' || platform === 'youtube' ? 'aspect-[9/16] md:aspect-video' : ''} ${platform === 'instagram' ? 'aspect-[9/16]' : ''}`}>
                            {platform === 'youtube' ? (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                                    title="YouTube video performance"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="absolute inset-0 w-full h-full border-0"
                                />
                            ) : (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.instagram.com/p/${videoId}/embed`}
                                    frameBorder="0"
                                    allowFullScreen
                                    scrolling="no"
                                    className="absolute inset-0 w-full h-full border-0 bg-transparent"
                                />
                            )}
                        </div>

                        <div className="w-full flex flex-col sm:flex-row items-center justify-between mt-6 px-2 gap-4">
                            <div className="flex flex-col text-center sm:text-left">
                                <span className="text-sm md:text-base font-bold text-white tracking-widest uppercase font-sans">
                                    {platform === 'youtube' ? 'Masterpiece' : 'Short-Form'}
                                </span>
                                <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.2em] mt-1">
                                    {viewCount} Views
                                </span>
                            </div>

                            <a
                                href={originalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-2 border border-[#D4AF37]/50 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-black"
                            >
                                Open Original
                                <ExternalLink size={14} className="opacity-70 group-hover:opacity-100" />
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
