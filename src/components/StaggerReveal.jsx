import React from 'react';
import { motion } from 'framer-motion';

export default function StaggerReveal({ children, delay = 0, staggerChildren = 0.08, className = "", direction = "up" }) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: delay,
                staggerChildren: staggerChildren
            }
        }
    };

    const getItemInitial = () => {
        switch (direction) {
            case "up": return { opacity: 0, y: 20 };
            case "down": return { opacity: 0, y: -20 };
            case "left": return { opacity: 0, x: 20 };
            case "right": return { opacity: 0, x: -20 };
            case "scale": return { opacity: 0, scale: 0.9 };
            default: return { opacity: 0, y: 20 };
        }
    };

    const itemVariants = {
        hidden: getItemInitial(),
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className={className}
        >
            {React.Children.map(children, (child) => (
                <motion.div variants={itemVariants}>
                    {child}
                </motion.div>
            ))}
        </motion.div>
    );
}
