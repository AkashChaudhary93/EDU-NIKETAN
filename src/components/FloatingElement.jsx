import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * A component that makes its children gently float up and down.
 * Respects prefers-reduced-motion for accessibility.
 */
export default function FloatingElement({
    children,
    className = "",
    amplitude = 8, // How far it floats (in pixels)
    duration = 4, // One full cycle duration (in seconds)
    delay = 0,
}) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            className={className}
            animate={{
                y: [0, -amplitude, 0, amplitude, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
                delay,
            }}
        >
            {children}
        </motion.div>
    );
}
