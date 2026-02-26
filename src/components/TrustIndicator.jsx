import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Zap, ShieldCheck, Languages } from 'lucide-react';
import AnimateNumber from './AnimateNumber';

const trustItems = [
  {
    value: 300,
    suffix: "+",
    label: "Student Tested",
    icon: <GraduationCap className="w-6 h-6 text-blue-400" />
  },
  {
    value: 20000,
    suffix: "+",
    label: "Concurrent Capacity",
    icon: <Zap className="w-6 h-6 text-yellow-500" />
  },
  {
    value: 0,
    suffix: "",
    label: "Security Breaches",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />
  },
  {
    value: 50,
    suffix: "+",
    label: "Languages Supported",
    icon: <Languages className="w-6 h-6 text-indigo-400" />
  }
];

// Duplicate items for seamless loop
const marqueeItems = [...trustItems, ...trustItems, ...trustItems];

export default function TrustIndicator() {
  return (
    <div className="absolute bottom-0 left-0 w-full bg-[#0a1a2f]/80 backdrop-blur-xl border-t border-white/10 hidden md:flex overflow-hidden py-8">
      <div className="flex animate-scroll hover:pause-animation w-max gap-20 px-10">
        {marqueeItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 text-white group shrink-0"
          >
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/5">
              {item.icon}
            </div>
            <div>
              <span className="block text-2xl font-black tracking-tight leading-none mb-1">
                <AnimateNumber value={item.value} suffix={item.suffix} />
              </span>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Fade Gradients for Smooth Edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a1a2f] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a1a2f] to-transparent pointer-events-none" />
    </div>
  );
}
