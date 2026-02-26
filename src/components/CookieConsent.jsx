import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already consented
        const hasConsented = localStorage.getItem('cookieConsent');
        if (!hasConsented) {
            // Show banner after a short delay
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookieConsent', 'false');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="fixed bottom-0 left-0 right-0 z-[1000] p-4 md:p-6"
                >
                    <div className="max-w-4xl mx-auto bg-[#0a1a2f] border border-white/10 rounded-2xl p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                            <div className="flex items-start gap-4 flex-1">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                    <Cookie className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-white font-bold mb-1">We value your privacy</p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        We use cookies to enhance your browsing experience and analyze our traffic.
                                        By clicking "Accept", you consent to our use of cookies.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <button
                                    onClick={handleDecline}
                                    className="flex-1 md:flex-none px-5 py-2.5 text-sm font-bold text-gray-400 hover:text-white transition-colors"
                                >
                                    Decline
                                </button>
                                <button
                                    onClick={handleAccept}
                                    className="flex-1 md:flex-none px-6 py-2.5 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
                                >
                                    Accept
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
