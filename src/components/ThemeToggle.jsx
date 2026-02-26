import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = "" }) {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <motion.button
            onClick={toggleTheme}
            className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-300 ${isDark
                    ? 'bg-gray-700 border border-gray-600'
                    : 'bg-blue-100 border border-blue-200'
                } ${className}`}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
            {/* Background icons */}
            <Sun className={`absolute left-1.5 top-1.5 w-5 h-5 transition-opacity ${isDark ? 'opacity-30 text-gray-500' : 'opacity-100 text-amber-500'}`} />
            <Moon className={`absolute right-1.5 top-1.5 w-5 h-5 transition-opacity ${isDark ? 'opacity-100 text-blue-400' : 'opacity-30 text-gray-400'}`} />

            {/* Sliding knob */}
            <motion.div
                className={`w-6 h-6 rounded-full shadow-md ${isDark ? 'bg-gray-900' : 'bg-white'
                    }`}
                animate={{ x: isDark ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
        </motion.button>
    );
}
