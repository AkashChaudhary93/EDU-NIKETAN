import React from 'react';

// Reusable skeleton loading components
export function SkeletonPulse({ className = "" }) {
    return (
        <div className={`animate-pulse bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer rounded ${className}`} />
    );
}

export function SkeletonText({ lines = 3, className = "" }) {
    return (
        <div className={`space-y-3 ${className}`}>
            {Array.from({ length: lines }).map((_, i) => (
                <SkeletonPulse
                    key={i}
                    className={`h-4 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
                />
            ))}
        </div>
    );
}

export function SkeletonCard({ className = "" }) {
    return (
        <div className={`p-6 rounded-2xl bg-gray-900/50 border border-white/5 ${className}`}>
            <SkeletonPulse className="w-12 h-12 rounded-xl mb-4" />
            <SkeletonPulse className="h-6 w-2/3 mb-3" />
            <SkeletonText lines={2} />
        </div>
    );
}

export function SkeletonAvatar({ size = "md", className = "" }) {
    const sizes = {
        sm: "w-8 h-8",
        md: "w-12 h-12",
        lg: "w-16 h-16",
        xl: "w-24 h-24"
    };

    return (
        <SkeletonPulse className={`rounded-full ${sizes[size]} ${className}`} />
    );
}

export function SkeletonImage({ className = "", aspectRatio = "aspect-video" }) {
    return (
        <SkeletonPulse className={`${aspectRatio} rounded-xl ${className}`} />
    );
}

// Example usage component
export function SkeletonProductCard() {
    return (
        <div className="p-8 rounded-3xl bg-gray-900/30 border border-white/5">
            <div className="flex items-center gap-4 mb-6">
                <SkeletonPulse className="w-14 h-14 rounded-2xl" />
                <div className="flex-1">
                    <SkeletonPulse className="h-5 w-1/2 mb-2" />
                    <SkeletonPulse className="h-3 w-1/3" />
                </div>
            </div>
            <SkeletonImage className="mb-6" />
            <SkeletonText lines={3} />
        </div>
    );
}
