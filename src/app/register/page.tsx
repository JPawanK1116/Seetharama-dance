import React from 'react';

export default function RegisterPage() {
    return (
        <div className="pt-20 pb-32 min-h-screen bg-[#0a0a0a]">
            <div className="container mx-auto px-6 max-w-5xl relative z-10">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 mt-12">
                    <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[10px] mb-4 border border-[#D4AF37]/20 px-4 py-1.5 rounded-sm bg-[#D4AF37]/5">Online Dance Classes</span>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black text-white">
                        Register <span className="italic text-[#888] font-normal">New Batch</span>
                    </h1>
                    <p className="mt-6 text-[#999] text-sm tracking-widest uppercase">Under the direct guidance of Seetharamulu Mam</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Program Details from Poster */}
                    <div className="space-y-8">
                        <div className="border border-[#D4AF37]/30 p-8 relative overflow-hidden group hover:border-[#D4AF37] transition-colors">
                            <div className="absolute top-0 right-0 bg-[#800020] text-white text-[9px] uppercase tracking-widest font-bold px-4 py-1">Limited Seats</div>
                            <h3 className="text-[#D4AF37] font-playfair text-3xl mb-6">Program Highlights</h3>

                            <ul className="space-y-6">
                                <li className="flex items-center gap-4 border-b border-[#222] pb-4">
                                    <span className="text-[#D4AF37] opacity-60">01</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-[#666] tracking-widest uppercase font-bold">Eligibility</span>
                                        <span className="text-white text-lg">AGE GROUP 35+ (Only for Women)</span>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 border-b border-[#222] pb-4">
                                    <span className="text-[#D4AF37] opacity-60">02</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-[#666] tracking-widest uppercase font-bold">Timings</span>
                                        <span className="text-white text-lg">Morning: 6:00 AM - 8:00 AM</span>
                                        <span className="text-white text-lg">Evening: 6:00 PM - 9:00 PM</span>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 border-b border-[#222] pb-4">
                                    <span className="text-[#D4AF37] opacity-60">03</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-[#666] tracking-widest uppercase font-bold">Structure</span>
                                        <span className="text-white text-lg">Monthly Plan: 8 to 12 Classes</span>
                                    </div>
                                </li>

                                <li className="flex items-center gap-4 border-b border-[#222] pb-4">
                                    <span className="text-[#D4AF37] opacity-60">04</span>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-[#666] tracking-widest uppercase font-bold">Contact</span>
                                        <span className="text-[#D4AF37] text-lg">+91 7799345414</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <p className="text-xs text-[#888] leading-relaxed italic border-l block border-[#D4AF37] pl-4">
                            "Experience the divine art of classical dance. Transform your body, mind, and soul."
                        </p>
                    </div>

                    {/* Registration Form */}
                    <div className="glass-card p-8 md:p-12 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                        <h3 className="text-[#D4AF37] font-playfair text-2xl mb-8">Enrollment Form</h3>
                        <form className="space-y-6 flex flex-col">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">First Name</label>
                                    <input type="text" className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors text-sm" placeholder="e.g. Aditi" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Last Name</label>
                                    <input type="text" className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors text-sm" placeholder="e.g. Sharma" />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Phone Number (WhatsApp)</label>
                                <input type="tel" className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors text-sm" placeholder="+91 XXXXX XXXXX" />
                            </div>

                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Age</label>
                                <input type="number" min="35" className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors text-sm" placeholder="Must be 35+" />
                            </div>

                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Preferred Batch</label>
                                <select defaultValue="" className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors text-sm appearance-none">
                                    <option value="" disabled>Select Timeline Option</option>
                                    <option value="morning">Morning (6:00 AM - 8:00 AM)</option>
                                    <option value="evening">Evening (6:00 PM - 9:00 PM)</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Previous Experience (If Any)</label>
                                <textarea rows={3} className="w-full bg-black/50 border border-[#333] px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none text-sm" placeholder="Briefly describe your dance background..."></textarea>
                            </div>

                            <div className="pt-4">
                                <button type="button" className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-[11px] font-black uppercase tracking-[0.2em] py-4 w-full shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:from-[#FFDF73] hover:to-[#D4AF37] transition-all">
                                    Submit Application
                                </button>
                            </div>

                            <p className="text-[#666] text-[9px] text-center mt-4">
                                By submitting this form, you acknowledge that batches are subject to availability and the 35+ Women's criteria.
                            </p>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}
