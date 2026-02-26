import React from 'react';
import { motion } from 'framer-motion';

export default function ScrollSection({ children, className = "", delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
