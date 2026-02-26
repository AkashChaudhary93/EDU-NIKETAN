import React from 'react';

/**
 * LivingBackground - Optimized for performance
 * Static gradient background without blur effects
 */
const LivingBackground = ({ className = "" }) => {
    return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {/* Static gradient blobs - no animation, no blur */}
            <div
                className="absolute top-0 -left-20 w-[500px] h-[500px] rounded-full opacity-20"
                style={{
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)'
                }}
            />
            <div
                className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full opacity-15"
                style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)'
                }}
            />
            <div
                className="absolute -bottom-20 left-1/3 w-[450px] h-[450px] rounded-full opacity-15"
                style={{
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)'
                }}
            />
        </div>
    );
};

export default LivingBackground;
