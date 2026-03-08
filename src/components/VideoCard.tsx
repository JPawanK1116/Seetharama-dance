"use client";

import React from 'react';
import { Play } from 'lucide-react';
import Image from 'next/image';

interface VideoCardProps {
    id: string;
    thumbnailUrl: string;
    title: string;
    viewCount: string;
    platform: 'youtube' | 'instagram';
}

export const VideoCard: React.FC<VideoCardProps> = ({ id, thumbnailUrl, title, viewCount, platform }) => {
    const [isPlaying, setIsPlaying] = React.useState(false);

    if (isPlaying) {
        return (
            <div className="relative h-full w-full overflow-hidden bg-black border border-[#222] hover:border-[#D4AF37]/50 transition-all duration-500 rounded-sm">
                {platform === 'youtube' ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=0&rel=0`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                    />
                ) : (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.instagram.com/p/${id}/embed/?hidecaption=true&theme=dark`}
                        frameBorder="0"
                        allowFullScreen
                        scrolling="no"
                        className="absolute inset-0 w-full h-full border-0 bg-transparent"
                    />
                )}
            </div>
        );
    }

    // For YouTube, show custom thumbnail and swap to iframe on click
    return (
        <div
            onClick={() => setIsPlaying(true)}
            className="group relative cursor-pointer h-full w-full overflow-hidden bg-black flex flex-col hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-500 border border-[#222] hover:border-[#D4AF37]/50 rounded-sm"
        >
            {/* 9:16 Aspect Ratio Enforced Container */}
            <div className="relative h-full w-full overflow-hidden">
                {thumbnailUrl ? (
                    <Image
                        src={thumbnailUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-[#555] font-medium">
                        Media Unavailable
                    </div>
                )}

                {/* Elegant Dark Gradient Overlay for text readability on hover and bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Minimal Play Icon - Center */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100 scale-90 group-hover:scale-100">
                    <div className="flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37]">
                        <Play fill="currentColor" size={20} className="ml-1 md:size-[24px]" />
                    </div>
                </div>

                {/* View Count - Top Right */}
                <div className="absolute top-3 right-3 md:top-4 md:right-4 px-2 py-1 bg-black/60 backdrop-blur-md text-[#D4AF37] text-[9px] md:text-[10px] font-bold tracking-widest uppercase rounded-sm border border-[#D4AF37]/20">
                    {viewCount}
                </div>

                {/* Text Content - Always visible at bottom, slides up slightly on hover */}
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="line-clamp-2 text-xs md:text-sm font-bold text-white leading-snug font-playfair drop-shadow-md">
                        {title}
                    </h3>
                    <div className="w-6 h-[1px] bg-[#800020] mt-3 group-hover:w-12 transition-all duration-500" />
                </div>
            </div>
        </div>
    );
};
