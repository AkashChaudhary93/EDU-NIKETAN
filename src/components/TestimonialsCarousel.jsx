import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialsCarousel({ className = "" }) {
    const [current, setCurrent] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const testimonials = [
        {
            quote: "EduNiketan transformed our examination process. What used to take weeks now takes hours, with zero security concerns.",
            author: "Dr. Rajesh Kumar",
            role: "Dean of Examinations",
            institution: "Premier University"
        },
        {
            quote: "EduNiketan's infrastructure stability during our 15,000-student concurrent exam was remarkable. Not a single technical issue.",
            author: "Prof. Anita Sharma",
            role: "Controller of Exams",
            institution: "National Institute of Technology"
        },
        {
            quote: "Binary encryption and AI proctoring gave us the confidence to conduct high-stakes assessments online.",
            author: "Dr. Vikram Singh",
            role: "Academic Director",
            institution: "State Medical University"
        },
        {
            quote: "The support team's 24/7 availability during exam windows is what sets EduNiketan apart from competitors.",
            author: "Priya Mehta",
            role: "IT Head",
            institution: "Business Management College"
        }
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, testimonials.length]);

    const goTo = (index) => {
        setCurrent(index);
        setIsAutoPlaying(false);
    };

    const goNext = () => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
        setIsAutoPlaying(false);
    };

    const goPrev = () => {
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        setIsAutoPlaying(false);
    };

    return (
        <section className={`py-24 bg-[#020617] relative overflow-hidden ${className}`}>
            {/* Background */}
            <div className="absolute inset-0 mesh-gradient opacity-20" />

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <p className="text-blue-500 text-sm font-black uppercase tracking-[0.3em] mb-4">
                        Client Success Stories
                    </p>
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        Trusted by Leading Institutions
                    </h2>
                </div>

                {/* Carousel */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="text-center"
                        >
                            <Quote className="w-12 h-12 text-blue-500/30 mx-auto mb-6" />
                            <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8 max-w-3xl mx-auto">
                                "{testimonials[current].quote}"
                            </blockquote>
                            <div>
                                <p className="text-white font-bold text-lg">
                                    {testimonials[current].author}
                                </p>
                                <p className="text-gray-400 text-sm">
                                    {testimonials[current].role}, {testimonials[current].institution}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <button
                        onClick={goPrev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={goNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-10">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goTo(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === current
                                ? 'bg-blue-500 w-6'
                                : 'bg-white/20 hover:bg-white/40'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
