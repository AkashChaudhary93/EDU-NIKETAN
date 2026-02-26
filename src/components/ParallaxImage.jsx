import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxImage({ src, alt, className }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

    return (
        <div
            ref={ref}
            className={`relative overflow-hidden ${className}`}
        >
            <motion.img
                style={{ y, scale: 1.25 }}
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"; }}
            />

            {/* Optional Overlay for depth */}
            <div className="absolute inset-0 bg-black/10" />
        </div>
    );
}
