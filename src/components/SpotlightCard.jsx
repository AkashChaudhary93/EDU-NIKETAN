import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function SpotlightCard({ children, className = "", dark = true, variant = "standard" }) {
    const cardRef = useRef(null);
    const [opacity, setOpacity] = useState(0);
    const { theme } = useTheme();
    const isLightMode = theme === 'light';

    // Mouse coordinates for Tilt
    const handleMouseMove = (e) => {
        if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) return;
        const rect = cardRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty('--x', `${x}px`);
        cardRef.current.style.setProperty('--y', `${y}px`);
    };

    const handleMouseEnter = () => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        setOpacity(1);
    };
    const handleMouseLeave = () => {
        setOpacity(0);
    };

    const isPremium = variant === "premium";

    // Determine card base classes based on theme
    const getCardClasses = () => {
        if (isPremium) {
            if (isLightMode) {
                return 'shadow-xl shadow-blue-500/[0.06]';
            }
            return 'shadow-2xl shadow-black/50';
        }
        if (dark) {
            if (isLightMode) {
                return 'shadow-lg shadow-blue-500/5';
            }
            return 'shadow-2xl shadow-black/50';
        }
        return 'shadow-lg shadow-blue-500/5';
    };

    const spotlightColor = (isLightMode || (!dark && !isPremium))
        ? 'rgba(59, 130, 246, 0.15)'
        : 'rgba(59, 130, 246, 0.4)';

    const glowColor = (isLightMode || (!dark && !isPremium))
        ? 'rgba(59, 130, 246, 0.04)'
        : 'rgba(59, 130, 246, 0.12)';

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`group relative overflow-hidden rounded-2xl border transition-all duration-500
                ${getCardClasses()} ${className}`}
        >
            {/* Premium Shine Effect */}
            {isPremium && (
                <div
                    className="pointer-events-none absolute -inset-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                        background: isLightMode
                            ? `radial-gradient(circle at var(--x) var(--y), rgba(59,130,246,0.06) 0%, transparent 60%)`
                            : `radial-gradient(circle at var(--x) var(--y), rgba(255,255,255,0.1) 0%, transparent 60%)`
                    }}
                />
            )}

            {/* Dynamic Spotlight Border */}
            <div
                className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300 z-30 opacity-0 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(400px circle at var(--x) var(--y), ${spotlightColor}, transparent 40%)`,
                    padding: '1.5px'
                }}
            />

            {/* Inward Spotlight Glow */}
            <div
                className="pointer-events-none absolute -inset-px transition duration-300 z-0"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at var(--x) var(--y), ${glowColor}, transparent 40%)`,
                }}
            />

            <div className={`relative z-10 ${isPremium ? 'p-1' : 'p-[1px]'} subpixel-antialiased`}>
                <div style={{ transform: "translateZ(20px)" }} className="h-full w-full">
                    {children}
                </div>
            </div>
        </motion.div>
    );
}
