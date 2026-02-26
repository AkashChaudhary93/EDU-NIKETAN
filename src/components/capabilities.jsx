import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Server, FileCheck, CheckCircle2 } from 'lucide-react';
import { BentoContainer, BentoCard } from './BentoGrid';
import { TextReveal } from './TextReveal';
import ReactiveIcon from './ReactiveIcon';
import TiltCard from './TiltCard';
import { useTheme } from '../context/ThemeContext';

const capabilities = [
  {
    title: "Military-Grade Security",
    icon: ShieldAlert,
    iconColor: "rgb(59 130 246)",
    description: "Robust protection for high-stakes digital environments.",
    features: [
      "Binary encryption",
      "Proprietary authenticated browser",
      "Forensic video retention",
    ],
    span: "col-span-12 lg:col-span-8",
    delay: 0
  },
  {
    title: "Enterprise Scalability",
    icon: Server,
    iconColor: "rgb(79 70 229)",
    description: "Built for massive concurrency.",
    features: [
      "20,000+ conc. students",
      "99.9% uptime",
    ],
    span: "col-span-12 lg:col-span-4",
    delay: 0.1
  },
  {
    title: "Regulatory Compliance",
    icon: FileCheck,
    iconColor: "rgb(16 185 129)",
    description: "Aligned with national and international standards.",
    features: [
      "Public Exams Act 2024",
      "ISO 27001 roadmap",
      "NEP 2020 aligned",
    ],
    span: "col-span-12",
    delay: 0.2
  }
];

export default function Capabilities() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <section className={`py-24 relative overflow-hidden ${isLight ? 'bg-slate-50' : 'bg-[#0a1a2f]'}`}>
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
      <div className={`absolute top-0 right-0 w-[500px] h-[500px] ${isLight ? 'bg-blue-200/30' : 'bg-blue-500/10'} rounded-full blur-[100px] animate-pulse-slow pointer-events-none`} />

      <div className="max-w-[1280px] mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className={`text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight overflow-hidden ${isLight ? 'text-slate-900' : 'text-white'}`}>
            <TextReveal delay={0.1}>Our Technology</TextReveal>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"
          />
        </div>

        <BentoContainer>
          {capabilities.map((cap, index) => (
            <BentoCard key={index} span={cap.span} delay={cap.delay} className="group">
              <TiltCard className="h-full">
                <div
                  className={`group relative p-8 rounded-3xl border transition-colors duration-300 h-full overflow-hidden
                    ${isLight
                      ? 'border-gray-200 bg-white hover:bg-gray-50 shadow-lg shadow-blue-500/[0.04]'
                      : 'border-white/5 bg-[#030712]/50 hover:bg-[#030712]/80'
                    }`}
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r from-blue-500/50 to-purple-500/50 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/50 to-purple-500/50 p-[1px] mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <div className={`w-full h-full rounded-[14px] flex items-center justify-center ${isLight ? 'bg-white' : 'bg-[#0a1a2f]'}`}>
                        <ReactiveIcon icon={cap.icon} size={28} color={isLight ? cap.iconColor : 'white'} />
                      </div>
                    </div>

                    <h3 className={`text-xl font-bold mb-3 transition-colors ${isLight ? 'text-slate-900 group-hover:text-blue-700' : 'text-white group-hover:text-blue-200'}`}>{cap.title}</h3>
                    <p className={`text-sm leading-relaxed mb-6 transition-colors ${isLight ? 'text-slate-500 group-hover:text-slate-600' : 'text-gray-400 group-hover:text-gray-300'}`}>
                      {cap.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {cap.features.map((feature, i) => (
                        <span key={i} className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-md transition-all
                          ${isLight
                            ? 'bg-slate-100 text-slate-600 border border-slate-200 group-hover:border-blue-300 group-hover:text-blue-700 group-hover:bg-blue-50'
                            : 'bg-white/5 text-gray-500 border border-white/5 group-hover:border-white/20 group-hover:text-white'
                          }`}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </BentoCard>
          ))}
        </BentoContainer>

      </div>
    </section>
  );
}
