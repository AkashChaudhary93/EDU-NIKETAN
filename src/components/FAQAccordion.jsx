import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`border rounded-2xl overflow-hidden transition-all duration-500 ${isOpen
                    ? 'bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border-blue-500/30 shadow-xl shadow-blue-500/10'
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                }`}
        >
            <button
                onClick={onClick}
                className="w-full px-6 py-6 md:px-8 flex items-center justify-between text-left group gap-4"
            >
                <span className={`text-lg md:text-xl font-bold transition-colors duration-300 ${isOpen ? 'text-blue-400' : 'text-gray-200 group-hover:text-white'
                    }`}>
                    {question}
                </span>

                {/* Animated rotating chevron */}
                <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 border shrink-0 ${isOpen
                            ? 'bg-blue-600 text-white border-blue-500'
                            : 'bg-white/5 text-gray-500 border-white/10 group-hover:bg-white/10 group-hover:text-white'
                        }`}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                    <ChevronDown className="w-5 h-5" />
                </motion.div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.25, delay: 0.1 }
                        }}
                    >
                        <div className="px-6 md:px-8 pb-8 pt-0">
                            <motion.div
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                                className="border-t border-white/10 pt-6"
                            >
                                <p className="text-gray-400 leading-relaxed font-medium text-base md:text-lg">
                                    {answer}
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default function FAQAccordion({ items }) {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div className="w-full max-w-3xl mx-auto space-y-4">
            {items.map((item, index) => (
                <FAQItem
                    key={index}
                    index={index}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === index}
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
            ))}
        </div>
    );
}
