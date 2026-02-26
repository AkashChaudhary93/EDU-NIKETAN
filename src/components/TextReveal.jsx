import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Animate text word by word
export function TextReveal({ children, className = "", delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const words = children.split(" ");

    return (
        <span ref={ref} className={className}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden">
                    <motion.span
                        className="inline-block"
                        initial={{ y: "100%" }}
                        animate={isInView ? { y: 0 } : {}}
                        transition={{
                            duration: 0.5,
                            delay: delay + i * 0.05,
                            ease: [0.16, 1, 0.3, 1] // Apple-like ease
                        }}
                    >
                        {word}
                    </motion.span>
                    {i < words.length - 1 && "\u00A0"}
                </span>
            ))}
        </span>
    );
}

// Animate text character by character
export function CharReveal({ children, className = "", delay = 0, stagger = 0.02 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const chars = children.split("");

    return (
        <span ref={ref} className={className}>
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.3,
                        delay: delay + i * stagger,
                        ease: [0.16, 1, 0.3, 1]
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
}

// Animate text line by line (split by \n or <br>)
export function LineReveal({ children, className = "", delay = 0, stagger = 0.1 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const lines = typeof children === 'string' ? children.split('\n') : [children];

    return (
        <div ref={ref} className={className}>
            {lines.map((line, i) => (
                <div key={i} className="overflow-hidden">
                    <motion.div
                        initial={{ y: "100%", opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{
                            duration: 0.6,
                            delay: delay + i * stagger,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                    >
                        {line}
                    </motion.div>
                </div>
            ))}
        </div>
    );
}

// Fade up animation for blocks
export function FadeUp({ children, className = "", delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.16, 1, 0.3, 1]
            }}
        >
            {children}
        </motion.div>
    );
}
