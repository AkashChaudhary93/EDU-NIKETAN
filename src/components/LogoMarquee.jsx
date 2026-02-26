import React from 'react';

// Logo Marquee - CSS-driven infinite scroll for maximum performance
export default function LogoMarquee({ className = "" }) {
    // Client/Partner logos - using placeholder images for now
    // Replace with actual partner logos as they become available
    const logos = [
        { name: "Partner University", src: "/images/LPU-Icon-Logo.jpg" },
        { name: "ISO Certified", src: "/images/iso-symbol.png" },
        { name: "Government Partner", src: "/images/global.jpg.png" },
        { name: "Enterprise Client", src: "/images/encrypted.png" },
        { name: "Tech Partner", src: "/images/performance.png" },
        { name: "Security Verified", src: "/images/security.png" },
    ];

    // Duplicate for seamless infinite scroll
    const allLogos = [...logos, ...logos];

    return (
        <section className={`py-16 bg-[#020617] overflow-hidden border-y border-white/5 ${className}`}>
            <div className="max-w-[1280px] mx-auto px-6 mb-8">
                <p className="text-center text-gray-500 text-sm font-black uppercase tracking-[0.3em]">
                    Trusted by Leading Institutions
                </p>
            </div>

            <div className="relative">
                {/* Gradient Fade Edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />

                {/* Scrolling Track */}
                <div className="flex animate-scroll gap-16 hover:pause">
                    {allLogos.map((logo, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 flex items-center justify-center w-32 h-16 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        >
                            <img
                                src={logo.src}
                                alt={logo.name}
                                className="max-h-12 max-w-full object-contain"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
