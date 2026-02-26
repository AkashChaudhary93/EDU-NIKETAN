import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

// Simplified animated number that formats nicely
function AnimatedMetric({ value, suffix, label, delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [displayValue, setDisplayValue] = useState("0");

    useEffect(() => {
        if (!isInView) return;

        const duration = 2000;
        const startTime = Date.now();

        const animate = () => {
            const progress = Math.min((Date.now() - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * value;

            // Format based on size
            if (value >= 1000000) {
                setDisplayValue((current / 1000000).toFixed(1) + "M");
            } else if (value >= 1000) {
                setDisplayValue(Math.round(current / 1000) + "K");
            } else if (value < 100) {
                setDisplayValue(current.toFixed(1));
            } else {
                setDisplayValue(Math.round(current).toString());
            }

            if (progress < 1) requestAnimationFrame(animate);
        };

        const timer = setTimeout(() => requestAnimationFrame(animate), delay * 100);
        return () => clearTimeout(timer);
    }, [isInView, value, delay]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: delay * 0.1, duration: 0.5 }}
            className="text-center flex-1 min-w-[140px] py-4"
        >
            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
                {displayValue}{suffix}
            </div>
            <p className="text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                {label}
            </p>
        </motion.div>
    );
}

export default function MetricsStrip({ className = "" }) {
    const metrics = [
        { value: 3200000, suffix: "+", label: "Exams" },
        { value: 500, suffix: "+", label: "Institutions" },
        { value: 50000, suffix: "+", label: "Users" },
        { value: 99.9, suffix: "%", label: "Uptime" },
    ];

    return (
        <section className={`py-12 md:py-16 bg-[#0a1a2f] border-y border-white/5 ${className}`}>
            <div className="max-w-[1280px] mx-auto px-4 md:px-6">
                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                    {metrics.map((metric, index) => (
                        <AnimatedMetric
                            key={index}
                            value={metric.value}
                            suffix={metric.suffix}
                            label={metric.label}
                            delay={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
