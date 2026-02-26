import { motion } from 'framer-motion';

export function BentoContainer({ children, className = "" }) {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-6 ${className}`}>
            {children}
        </div>
    );
}

export function BentoCard({ children, className = "", span = "col-span-12 md:col-span-4", delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: delay, ease: [0.16, 1, 0.3, 1] }}
            className={`
                bento-card relative overflow-hidden flex flex-col
                ${span} ${className}
            `}
        >
            <div className="relative z-10 flex flex-col h-full">
                {children}
            </div>
        </motion.div>
    );
}
