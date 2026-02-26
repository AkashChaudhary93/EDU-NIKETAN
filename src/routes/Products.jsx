import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    ShieldCheck,
    Cpu,
    Globe,
    Lock,
    Layout,
    Zap,
    FileText,
    Users,
    ChevronRight,
    Database,
    BarChart3,
    Check,
    X,
    Building2,
    Landmark,
    GraduationCap,
    School,
    Trophy
} from 'lucide-react';
import StaggerReveal from "../components/StaggerReveal";
import SpotlightCard from "../components/SpotlightCard";
import ReactiveIcon from "../components/ReactiveIcon";
import Footer from "../components/footer";
import { useTheme } from "../context/ThemeContext";

// SAFE MODE: Replaced heavy JS physics with performant CSS transitions
const MagneticButton = ({ children, className }) => {
    return (
        <button
            className={`${className} hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300`}
            style={{ WebkitFontSmoothing: 'antialiased' }}
        >
            {children}
        </button>
    );
};

export default function Products() {
    const { theme } = useTheme();
    const isLight = theme === 'light';
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    return (
        <div className="bg-transparent selection:bg-blue-500/30">

            {/* Hero Section */}
            <section className={`relative min-h-[85vh] flex items-center pt-32 lg:pt-40 overflow-hidden selection:bg-blue-500/30 ${isLight ? 'bg-slate-50' : 'bg-[#020617] mesh-gradient'}`}>
                <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />
                <div className={`absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t pointer-events-none ${isLight ? 'from-slate-50 to-transparent' : 'from-[#020617] to-transparent'}`} />

                <div className="max-w-[1280px] mx-auto px-6 relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl"
                    >
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold mb-8 backdrop-blur-md shadow-lg ${isLight ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-blue-500/10' : 'bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-blue-500/5'}`}>
                            <ReactiveIcon icon={Zap} size={16} />
                            <span className="tracking-wide uppercase text-xs">Next-Generation Infrastructure</span>
                        </div>
                        <h1 className={`text-6xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-balance ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            Elite <span className="text-gradient inline-block" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Products
                            </span><br className="hidden md:block" /> for Elite Schools.
                        </h1>
                        <p className={`text-xl md:text-2xl font-medium mb-12 leading-relaxed max-w-2xl text-pretty border-l-4 pl-6 ${isLight ? 'text-slate-600 border-blue-500' : 'text-slate-400 border-blue-500/50'}`}>
                            Enterprise-grade power meets military-grade security.
                            Built for universities conducting high-stakes digital assessments.
                        </p>
                        <MagneticButton className="group flex items-center gap-3 px-8 py-4 bg-blue-600 rounded-2xl font-black text-white shadow-[0_20px_40px_-15px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-all border border-blue-400/20 ring-4 ring-blue-500/10">
                            <span>Schedule Meeting</span>
                            <ReactiveIcon icon={ChevronRight} size={20} className="group-hover:translate-x-1 transition-transform" />
                        </MagneticButton>
                    </motion.div>
                </div>
            </section>

            {/* Bento Grid Features */}
            <section className={`py-32 relative overflow-hidden ${isLight ? 'bg-slate-50' : 'bg-[#020617]'}`}>
                {/* Neural Atmosphere: Floating Orbs */}
                <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] animate-neural-float opacity-40 pointer-events-none mix-blend-screen" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] animate-neural-float opacity-30 animation-delay-2000 pointer-events-none mix-blend-screen" />

                {/* Subtle background texture */}
                <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 md:auto-rows-[180px]">

                        {/* EduCode Large Bento Box */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="md:col-span-4 md:row-span-3 lg:col-span-4 lg:row-span-4"
                        >
                            <SpotlightCard variant="premium" dark={!isLight} className={`h-full p-8 md:p-12 flex flex-col justify-between group transition-all duration-500 overflow-hidden shadow-2xl ${isLight ? 'shadow-blue-900/5 border-slate-200 bg-white/80' : 'shadow-black/50 border-white/10 bg-[#0a1a2f]/80'} backdrop-blur-xl`}>
                                <div>
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-lg transition-colors duration-300 ${isLight ? 'bg-blue-50 border border-blue-100 group-hover:bg-blue-600 shadow-blue-500/10' : 'bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-600 shadow-blue-500/5'}`}>
                                        <Layout className={`w-8 h-8 transition-colors ${isLight ? 'text-blue-600 group-hover:text-white' : 'text-blue-400 group-hover:text-white'}`} />
                                    </div>
                                    <h2 className={`text-4xl md:text-5xl font-black mb-6 tracking-tight text-balance uppercase drop-shadow-lg ${isLight ? 'text-slate-900' : 'text-white'}`}>EduCode</h2>
                                    <p className={`text-xl font-medium max-w-lg mb-12 leading-relaxed text-pretty ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                        The core engine of high-stakes testing. Secure, scalable, and audit-ready infrastructure
                                        powering thousands of concurrent examinations with zero margin for error.
                                    </p>
                                </div>
                                <div className="relative mt-auto group-hover:scale-[1.02] transition-transform duration-700">
                                    <div className={`absolute -inset-1 bg-gradient-to-r blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 ${isLight ? 'from-blue-400 to-cyan-300' : 'from-blue-500 to-cyan-500'}`} />
                                    <img
                                        src="/images/EduDashboard.jpg.png"
                                        alt="Dashboard"
                                        className={`relative w-full h-auto rounded-xl shadow-2xl ring-1 ${isLight ? 'border-slate-200 ring-slate-900/5' : 'border-white/10 ring-white/5'}`}
                                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1551288049-bbda38a5f850?q=80&w=1000"; }}
                                    />
                                </div>
                            </SpotlightCard>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-3 h-full"
                        >
                            <SpotlightCard variant="premium" className={`h-full p-8 md:p-10 flex flex-col justify-between relative overflow-hidden shadow-2xl backdrop-blur-xl group ${isLight ? 'shadow-blue-900/5 border-slate-200 bg-white/80' : 'shadow-black/50 border-white/10 bg-[#0a1a2f]/80'}`} dark={!isLight}>
                                <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[100px] blur-2xl opacity-50 ${isLight ? 'bg-blue-100' : 'bg-blue-500/10'}`} />
                                <div>
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-300 ${isLight ? 'bg-blue-50 border border-blue-100 group-hover:bg-blue-600' : 'bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-600'}`}>
                                        <ShieldCheck className={`w-6 h-6 transition-colors ${isLight ? 'text-blue-600 group-hover:text-white' : 'text-blue-400 group-hover:text-white'}`} />
                                    </div>
                                    <h3 className={`text-2xl font-black mb-6 tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>Security</h3>
                                    <ul className="space-y-4">
                                        {[
                                            "Binary Encryption",
                                            "Proprietary Browser",
                                            "AI Dual Proctoring",
                                            "Anti-Reverse Engine"
                                        ].map((item, i) => (
                                            <li key={i} className={`flex items-center gap-3 text-xs font-bold uppercase tracking-widest pl-2 border-l-2 hover:border-blue-500 transition-colors ${isLight ? 'text-slate-500 border-slate-200 hover:text-blue-600' : 'text-slate-400 border-slate-700 hover:text-blue-400'}`}>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className={`mt-8 flex items-center justify-between relative z-10 border-t pt-6 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                                    <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${isLight ? 'text-blue-600' : 'text-blue-400'}`}>Military Grade</span>
                                    <Lock className={`w-4 h-4 ${isLight ? 'text-slate-400' : 'text-slate-600'}`} />
                                </div>
                            </SpotlightCard>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="md:col-span-2 md:row-span-1 lg:col-span-2 lg:row-span-2 h-full"
                        >
                            <SpotlightCard variant="premium" dark={!isLight} className={`h-full p-8 flex flex-col justify-center transition-all duration-500 shadow-2xl backdrop-blur-xl group ${isLight ? 'shadow-blue-900/5 border-slate-200 bg-white/80' : 'shadow-black/50 border-white/10 bg-[#0a1a2f]/80'}`}>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors duration-300 ${isLight ? 'bg-indigo-50 border border-indigo-100 group-hover:bg-indigo-600' : 'bg-indigo-500/10 border border-indigo-500/20 group-hover:bg-indigo-600'}`}>
                                        <BarChart3 className={`w-5 h-5 transition-colors ${isLight ? 'text-indigo-600 group-hover:text-white' : 'text-indigo-400 group-hover:text-white'}`} />
                                    </div>
                                    <h3 className={`text-lg font-bold uppercase tracking-wide ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Performance</h3>
                                </div>
                                <p className={`font-black text-4xl tabular-nums tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>99.9% <span className={`text-[10px] font-bold uppercase tracking-widest block mt-2 ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`}>Uptime SLA</span></p>
                            </SpotlightCard>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="md:col-span-2 md:row-span-1 lg:col-span-2 lg:row-span-2 h-full"
                        >
                            <SpotlightCard variant="premium" dark={!isLight} className={`h-full p-8 flex flex-col justify-center transition-all duration-500 shadow-2xl backdrop-blur-xl group ${isLight ? 'shadow-blue-900/5 border-slate-200 bg-gradient-to-br from-white to-emerald-50/50' : 'shadow-black/50 border-white/10 bg-[#0a1a2f]/80'}`}>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${isLight ? 'bg-emerald-100/50 border border-emerald-200/50 group-hover:bg-emerald-600' : 'bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-600'}`}>
                                        <Users className={`w-6 h-6 transition-colors ${isLight ? 'text-emerald-600 group-hover:text-white' : 'text-emerald-400 group-hover:text-white'}`} />
                                    </div>
                                    <h3 className={`text-lg font-bold uppercase tracking-wide ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>Concurrency</h3>
                                </div>
                                <div>
                                    <div className="flex items-baseline gap-1">
                                        <p className={`text-5xl font-black tracking-tighter tabular-nums ${isLight ? 'text-slate-900' : 'text-white text-shadow-glow'}`}>20k<span className="text-emerald-400">+</span></p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>

                        {/* Technical Specs Large Strip */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="md:col-span-4 md:row-span-2 lg:col-span-6 lg:row-span-2"
                        >
                            <SpotlightCard className="h-full p-10 flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl bg-[#0b1221] border border-white/10 overflow-hidden relative" dark={true}>
                                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
                                <div className="flex-1 relative z-10">
                                    <h3 className="text-white text-3xl font-black uppercase tracking-tight mb-6">Global Compliance & Capability</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {["NEP 2020", "ISO 27001", "Public Exams Act 2024", "Multi-region"].map((tag, i) => (
                                            <span key={i} className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-default">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-12 relative z-10">
                                    <div className="text-center md:text-left border-l-2 border-white/5 pl-6 hover:border-blue-500/50 transition-colors group">
                                        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Content</p>
                                        <p className="text-white text-2xl font-black leading-none group-hover:text-blue-400 transition-colors">180+ Labs</p>
                                    </div>
                                    <div className="text-center md:text-left border-l-2 border-white/5 pl-6 hover:border-blue-500/50 transition-colors group">
                                        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Scale</p>
                                        <p className="text-white text-2xl font-black leading-none group-hover:text-blue-400 transition-colors">50+ Bio-checks</p>
                                    </div>
                                    <div className="hidden md:block border-l-2 border-white/5 pl-6 hover:border-blue-500/50 transition-colors group">
                                        <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Support</p>
                                        <p className="text-white text-2xl font-black leading-none group-hover:text-blue-400 transition-colors">24/7 Ops Hub</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>

                    </div>
                </div>
            </section >

            {/* Competitive Edge - Comparison Grid */}
            <section className={`py-24 border-t relative overflow-hidden ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617] border-white/5'}`}>
                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>The Competitive Edge</h2>
                        <p className={`text-xl font-medium max-w-2xl mx-auto ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>See why 500+ institutions are switching from legacy providers to EduCode.</p>
                    </div>

                    <StaggerReveal staggerChildren={0.1}>
                        <div className="hidden md:grid grid-cols-12 gap-8 px-8 mb-6 text-xs font-black uppercase tracking-widest opacity-60 text-slate-500">
                            <div className="col-span-4 pl-4">Feature</div>
                            <div className="col-span-4 text-blue-500">EduCode™</div>
                            <div className="col-span-4 text-red-400">Traditional Vendors</div>
                        </div>

                        {[
                            { feature: "Uptime Guarantee", us: "99.9% SLA (Financially Backed)", them: "< 95% (Best Effort)", icon: <Zap className="w-5 h-5" /> },
                            { feature: "Simultaneous Users", us: "20,000+ Concurrent", them: "< 2,000 Limit", icon: <Users className="w-5 h-5" /> },
                            { feature: "Security Protocol", us: "Binary Encryption + AI Proctor", them: "SSL Only + Manual Check", icon: <Lock className="w-5 h-5" /> },
                            { feature: "Deployment Time", us: "14 Days (Rapid Rollout)", them: "3-6 Months", icon: <Cpu className="w-5 h-5" /> },
                            { feature: "Support Model", us: "24/7 Dedicated Ops Hub", them: "Email Support (48h TAT)", icon: <ShieldCheck className="w-5 h-5" /> }
                        ].map((row, i) => (
                            <SpotlightCard key={i} className="mb-4 p-0 overflow-visible border-none bg-transparent shadow-none" dark={!isLight} variant="standard">
                                <div className={`grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-8 p-6 rounded-2xl border transition-all duration-300 group ${isLight ? 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10' : 'bg-[#0b1221] border-white/5 hover:border-blue-500/30 hover:bg-[#0b1b35]'}`}>
                                    <div className="col-span-12 md:col-span-4 flex items-center gap-4">
                                        <div className={`p-3 rounded-xl ${isLight ? 'bg-blue-50 text-blue-600' : 'bg-blue-500/10 text-blue-400 group-hover:text-blue-300 group-hover:bg-blue-500/20'} transition-colors`}>
                                            {row.icon}
                                        </div>
                                        <span className={`font-bold text-lg ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>{row.feature}</span>
                                    </div>

                                    <div className="col-span-12 md:col-span-4 flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 ring-4 ring-emerald-500/10">
                                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                        </div>
                                        <span className={`font-black text-lg ${isLight ? 'text-blue-600' : 'text-blue-400'} tracking-tight`}>{row.us}</span>
                                    </div>

                                    <div className="col-span-12 md:col-span-4 flex items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                        <div className="w-6 h-6 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                                            <X className="w-3.5 h-3.5" strokeWidth={3} />
                                        </div>
                                        <span className={`font-medium ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>{row.them}</span>
                                    </div>
                                </div>
                            </SpotlightCard>
                        ))}
                    </StaggerReveal>
                </div>
            </section >

            {/* Pricing Section - Interactive Toggle */}
            {/* <PricingSection /> */}

            {/* Target Deployment */}
            {/* Target Deployment */}
            <section className={`py-24 border-t ${isLight ? 'bg-[#f8fafc] border-slate-100' : 'bg-[#0a1a2f] border-white/5'}`}>
                <div className="max-w-[1280px] mx-auto px-6 text-center">
                    <h2 className={`text-4xl md:text-5xl font-black mb-16 tracking-tight text-balance uppercase ${isLight ? 'text-[#0a1a2f]' : 'text-white'}`}>Built For Excellence</h2>

                    <StaggerReveal staggerChildren={0.1} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {[
                            { title: "Elite Universities", icon: <GraduationCap className="w-8 h-8" /> },
                            { title: "Premium Colleges", icon: <School className="w-8 h-8" /> },
                            { title: "Govt Institutions", icon: <Landmark className="w-8 h-8" /> },
                            { title: "Corporate Labs", icon: <Building2 className="w-8 h-8" /> },
                            { title: "Olympiad Hubs", icon: <Trophy className="w-8 h-8" /> }
                        ].map((item, i) => (
                            <SpotlightCard key={i} className="h-full p-6 flex flex-col items-center justify-center gap-4 group cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10" variant="standard" dark={!isLight}>
                                <div className={`p-4 rounded-2xl transition-colors duration-300 ${isLight ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white'}`}>
                                    {item.icon}
                                </div>
                                <span className={`font-black uppercase tracking-widest text-xs ${isLight ? 'text-slate-700' : 'text-gray-300'}`}>
                                    {item.title}
                                </span>
                            </SpotlightCard>
                        ))}
                    </StaggerReveal>
                </div>
            </section>

            <Footer />
        </div >
    );
}
