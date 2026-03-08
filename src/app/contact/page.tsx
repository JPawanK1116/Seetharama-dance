import React from 'react';

export default function ContactPage() {
    return (
        <div className="pt-20 pb-32 min-h-screen bg-[#0a0a0a]">
            <div className="container mx-auto px-6 max-w-4xl relative z-10">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 mt-12">
                    <span className="text-[#D4AF37] uppercase tracking-[0.3em] font-bold text-[10px] mb-4 border border-[#D4AF37]/20 px-4 py-1.5 rounded-sm bg-[#D4AF37]/5">Get In Touch</span>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black text-white">
                        Contact <span className="italic text-[#888] font-normal">Studio</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h3 className="text-[#D4AF37] font-playfair text-2xl mb-4">India Headquarters</h3>
                            <p className="text-[#999] text-sm leading-loose">
                                Seetharama Choreographer Dance Academy<br />
                                Hyderabad, Telangana, India
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[#D4AF37] font-playfair text-2xl mb-4">Direct Lines</h3>
                            <p className="text-[#999] text-sm leading-loose">
                                <span className="text-white font-bold block mb-2">Admissions & Enquiries</span>
                                <a href="tel:+917799345414" className="hover:text-[#D4AF37] transition-colors">+91 7799345414</a>
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[#D4AF37] font-playfair text-2xl mb-4">Follow Masterpieces</h3>
                            <div className="flex gap-6 mt-4">
                                <a href="https://www.instagram.com/seetharamachoreographer/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[#222] flex items-center justify-center hover:border-[#D4AF37] transition-colors">
                                    <span className="text-[#D4AF37] text-xs">IG</span>
                                </a>
                                <a href="https://www.youtube.com/@seetharama_choreographer" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[#222] flex items-center justify-center hover:border-[#D4AF37] transition-colors">
                                    <span className="text-[#D4AF37] text-xs">YT</span>
                                </a>
                                <a href="#" className="w-10 h-10 border border-[#222] flex items-center justify-center hover:border-[#D4AF37] transition-colors">
                                    <span className="text-[#D4AF37] text-xs">FB</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Form */}
                    <div className="glass-card p-8">
                        <h3 className="text-[#D4AF37] font-playfair text-2xl mb-6">Send Message</h3>
                        <form className="space-y-6 flex flex-col">
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Full Name</label>
                                <input type="text" className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="Enter your name" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Email Address</label>
                                <input type="email" className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="Enter your email" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold uppercase tracking-widest text-[#666] mb-2 block">Message</label>
                                <textarea rows={4} className="w-full bg-transparent border-b border-[#333] py-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="button" className="mt-8 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-[10px] font-black uppercase tracking-[0.2em] py-4 w-full hover:from-[#FFDF73] hover:to-[#D4AF37] transition-all">Submit Enquiry</button>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}
