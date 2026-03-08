import React from 'react';

export default function AboutPage() {
    return (
        <div className="pt-20 pb-32 min-h-screen bg-[#0a0a0a]">
            <div className="container mx-auto px-6 max-w-4xl relative z-10">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 mt-12">
                    <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[10px] mb-4 border border-[#D4AF37]/20 px-4 py-1.5 rounded-sm bg-[#D4AF37]/5">The Legacy</span>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black text-white">
                        Seetharama <span className="italic text-[#888] font-normal">Choreographer</span>
                    </h1>
                </div>

                {/* Content Section */}
                <div className="glass-card p-8 md:p-12 mb-12">
                    <p className="text-lg md:text-xl text-[#ccc] leading-relaxed mb-8 font-playfair font-medium">
                        A name synonymous with excellence, grace, and an unwavering dedication to the classical arts.
                    </p>
                    <div className="w-12 h-[1px] bg-[#D4AF37] mb-8" />

                    <div className="space-y-6 text-sm text-[#999] leading-loose">
                        <p>
                            Holding a prestigious Guinness World Record, Seetharama has transformed the landscape of Indian classical dance on a global scale. The academy was founded with a singular vision: to preserve the rigorous traditions of authentic choreography while making them accessible to a worldwide audience through modern digital pedagogy.
                        </p>
                        <p>
                            With over decades of experience, multiple television and film appearances, and a global student base spanning multiple continents, the Seetharama Academy stands as a beacon for aspiring artists who seek to master the intricate rhythms and profound expressions of classical dance.
                        </p>
                        <p>
                            Under her direct tutelage, students do not just learn movements; they inherit a legacy crafted through blood, sweat, and profound discipline.
                        </p>
                    </div>
                </div>

                {/* Highlight Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="border border-[#222] p-6 text-center bg-black/50">
                        <h3 className="text-[#D4AF37] text-3xl font-playfair mb-2">1</h3>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#666]">Guinness Record</p>
                    </div>
                    <div className="border border-[#222] p-6 text-center bg-black/50">
                        <h3 className="text-[#D4AF37] text-3xl font-playfair mb-2">35+</h3>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#666]">Years Experience</p>
                    </div>
                    <div className="border border-[#222] p-6 text-center bg-black/50">
                        <h3 className="text-[#D4AF37] text-3xl font-playfair mb-2">Global</h3>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#666]">Student Base</p>
                    </div>
                    <div className="border border-[#222] p-6 text-center bg-black/50">
                        <h3 className="text-[#D4AF37] text-3xl font-playfair mb-2">10+</h3>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#666]">TV Shows</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
