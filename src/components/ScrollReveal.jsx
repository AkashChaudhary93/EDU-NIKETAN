import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ScrollReveal({
    children,
    className = "",
    delay = 0,
    direction = "up", // up, down, left, right, fade, scale
    duration = 0.6,
    once = true
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: "-50px" });

    const getInitialState = () => {
        switch (direction) {
            case "up": return { opacity: 0, y: 30 };
            case "down": return { opacity: 0, y: -30 };
            case "left": return { opacity: 0, x: 30 };
            case "right": return { opacity: 0, x: -30 };
            case "scale": return { opacity: 0, scale: 0.9 };
            case "fade":
            default: return { opacity: 0 };
        }
    };

    const variants = {
        hidden: getInitialState(),
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            transition: {
                duration,
                delay,
                ease: [0.16, 1, 0.3, 1] // Apple-like smooth ease
            }
        }
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
