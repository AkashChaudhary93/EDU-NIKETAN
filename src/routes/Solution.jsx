import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    ShieldCheck,
    Cpu,
    ArrowRight,
    Play,
    Building2,
    CheckCircle2,
    Users,
    MapPin,
    Building
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SpotlightCard from "../components/SpotlightCard";
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/footer';

export default function Solution() {
    const { theme } = useTheme();
    const isLight = theme === 'light';

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        }
    };

    return (
        <div className={`min-h-screen ${isLight ? 'bg-white' : 'bg-[#020617]'}`}>

            {/* Hero Section */}
            <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden ${isLight ? 'bg-white' : 'bg-[#0a1a2f]'}`}>
                {/* Background effects */}
                <div className={`absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[120px] -mr-[400px] -mt-[400px] pointer-events-none transition-colors duration-700 ${isLight ? 'bg-blue-200/50' : 'bg-blue-600/20'}`} />
                <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[100px] -ml-[300px] -mb-[300px] pointer-events-none transition-colors duration-700 ${isLight ? 'bg-indigo-200/40' : 'bg-indigo-600/10'}`} />

                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="max-w-xl"
                        >
                            {/* Compliance Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 ${isLight ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}
                            >
                                <ShieldCheck className="w-4 h-4" />
                                <span className="text-xs font-black uppercase tracking-widest">Public Examinations Act 2024 Compliant</span>
                            </motion.div>

                            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight leading-[1.1] ${isLight ? 'text-slate-900' : 'text-white'}`}>
                                Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">EdTech</span> Solution
                            </h1>

                            <p className={`text-lg md:text-xl font-medium mb-10 leading-relaxed max-w-lg ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                EduNiketan provides the digital infrastructure and comprehensive services like EduCode™ for secure, high-stakes institutional examinations.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/contact" className={`h-14 px-8 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl ${isLight ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/20'}`}>
                                    Schedule Meeting
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link to="/contact" className={`h-14 px-8 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-95 border-2 ${isLight ? 'border-slate-200 text-slate-700 hover:bg-slate-50' : 'border-white/10 text-white hover:bg-white/5'}`}>
                                    <Play className="w-4 h-4 fill-current" />
                                    Contact Us
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right Content - Dashboard Mockup */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                            className="relative lg:ml-10"
                        >
                            <SpotlightCard dark={!isLight} variant="standard" className={`p-2 rounded-[2rem] border relative z-10 ${isLight ? 'bg-white/50 border-slate-200 shadow-2xl shadow-blue-900/10' : 'bg-[#0a1a2f]/50 border-white/10 shadow-2xl shadow-black/50'}`}>
                                <div className={`relative rounded-3xl overflow-hidden border ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                                    <img src="/images/dashboard-mockup.png" alt="Platform Dashboard" className="w-full h-auto object-cover" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070"; }} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                                </div>

                                {/* Floating Stats Badge */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className={`absolute -bottom-6 -left-6 md:-left-10 p-4 rounded-2xl border shadow-xl flex items-center gap-4 ${isLight ? 'bg-white border-slate-100 shadow-blue-900/10' : 'bg-[#0b1221] border-white/10 shadow-black'}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>99.9% Reliable</p>
                                        <p className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Zero Failures</p>
                                    </div>
                                </motion.div>

                            </SpotlightCard>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Transition Heading */}
            <div className={`w-full py-12 md:py-16 px-6 ${isLight ? 'bg-white border-b border-slate-100' : 'bg-[#020617]'}`}>
                <div className="max-w-[1280px] mx-auto">
                    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        Building the <br className="hidden md:block" />
                        <span className="text-blue-500">Future of Education</span>
                    </h2>
                </div>
            </div>

            {/* Technology Grid */}
            <section className={`py-24 relative ${isLight ? 'bg-white' : 'bg-[#0a1a2f]'}`}>
                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-widest relative inline-block ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            Our Technology
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-full" />
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-6">
                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 hover:-translate-y-1 transition-transform duration-300 ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/50 border-white/5'}`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isLight ? 'bg-blue-50 text-blue-600' : 'bg-blue-500/10 text-blue-400'}`}>
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className={`text-xl font-black mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Military-Grade Security</h3>
                            <p className={`text-sm font-medium ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                Robust architecture with advanced digital rights management.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-6">
                                {["End-to-End Encryption", "Anti-Cheating Mechanisms", "Identity Verification"].map(tag => (
                                    <span key={tag} className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md ${isLight ? 'bg-slate-100 text-slate-600' : 'bg-white/5 text-slate-300'}`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </SpotlightCard>

                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 hover:-translate-y-1 transition-transform duration-300 ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/50 border-white/5'}`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isLight ? 'bg-blue-50 text-blue-600' : 'bg-blue-500/10 text-blue-400'}`}>
                                <Cpu className="w-6 h-6" />
                            </div>
                            <h3 className={`text-xl font-black mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Enterprise Scalability</h3>
                            <p className={`text-sm font-medium ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                Built for massive concurrency and zero downtime.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-6">
                                {["Auto-Scaling Servers", "Distributed CDN", "Global Edge Network"].map(tag => (
                                    <span key={tag} className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md ${isLight ? 'bg-slate-100 text-slate-600' : 'bg-white/5 text-slate-300'}`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </SpotlightCard>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 hover:-translate-y-1 transition-transform duration-300 ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/50 border-white/5'}`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isLight ? 'bg-blue-50 text-blue-600' : 'bg-blue-500/10 text-blue-400'}`}>
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className={`text-xl font-black mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Regulatory Compliance</h3>
                            <p className={`text-sm font-medium ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                Aligned with national and international standards.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-6">
                                {["Public Examinations Act 2024", "NEP 2020 Aligned", "Data Privacy Laws"].map(tag => (
                                    <span key={tag} className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md ${isLight ? 'bg-slate-100 text-slate-600' : 'bg-white/5 text-slate-300'}`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </SpotlightCard>
                    </div>
                </div>
            </section>

            {/* Proven at Scale */}
            <section className={`py-24 relative border-t border-b ${isLight ? 'bg-white border-slate-200' : 'bg-[#0b1221] border-white/5'}`}>
                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-widest ${isLight ? 'text-slate-900' : 'text-white'}`}>Proven at Scale</h2>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 md:p-12 overflow-hidden relative group ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/80 border-white/5'}`}>
                            {/* Decorative background glow */}
                            <div className={`absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none transition-transform duration-1000 group-hover:scale-110 ${isLight ? 'bg-orange-500' : 'bg-orange-600'}`} />

                            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8 mb-10">
                                <div className={`w-28 h-28 shrink-0 rounded-2xl flex items-center justify-center border shadow-lg overflow-hidden ${isLight ? 'bg-white border-slate-200' : 'bg-[#0b1221] border-white/10'}`}>
                                    <img src="/images/LPU-Icon-Logo.jpg" alt="LPU Logo" className="w-[80%] h-[80%] object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
                                    <Building2 className="w-12 h-12 text-slate-400 hidden" />
                                </div>
                                <div>
                                    <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tight mb-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>Lovely Professional University</h3>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Premier Institution Partner</span>
                                    </div>
                                    <p className={`text-sm font-medium leading-relaxed max-w-xl ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                        Automated massive-scale examinations with 100% uptime, redefining efficiency in higher education assessments.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                                <div className={`p-5 rounded-2xl flex items-center gap-4 border ${isLight ? 'bg-blue-600/10 border-blue-600/20 text-blue-700' : 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20 text-white'}`}>
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Reliability</p>
                                        <p className="text-lg font-bold">Zero Failures</p>
                                    </div>
                                </div>
                                <div className={`p-5 rounded-2xl flex items-center gap-4 border ${isLight ? 'bg-slate-100 border-slate-200 text-slate-800' : 'bg-white/5 border-white/10 text-slate-200'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isLight ? 'bg-slate-200 text-slate-600' : 'bg-white/10 text-slate-400'}`}>
                                        <Users className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70">High Scale</p>
                                        <p className="text-lg font-bold">200k+ Test Users</p>
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>
                    </div>
                </div>
            </section>

            {/* Multi-City Operations */}
            <section className={`py-24 relative ${isLight ? 'bg-white' : 'bg-[#0a1a2f]'}`}>
                <div className="max-w-[1280px] mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-widest relative inline-block ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            Multi-City Operations
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-full" />
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 hover:-translate-y-1 transition-transform duration-300 ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/50 border-white/5'}`}>
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${isLight ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-[#0b1221] border-white/10 text-blue-400'}`}>
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className={`text-2xl font-black uppercase tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Chandigarh</h3>
                                    <p className={`text-[10px] font-black uppercase tracking-widest text-blue-500`}>Technical & Development Hub</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                {["R&D and Product Architecture", "Data Security Operations", "Technical Support Center", "Infrastructure Monitoring"].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${isLight ? 'text-slate-400' : 'text-slate-600'}`} />
                                        <span className={`text-sm font-bold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </SpotlightCard>

                        <SpotlightCard dark={!isLight} variant="standard" className={`p-8 hover:-translate-y-1 transition-transform duration-300 ${isLight ? 'bg-white border-slate-200' : 'bg-[#020617]/50 border-white/5'}`}>
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${isLight ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-[#0b1221] border-white/10 text-blue-400'}`}>
                                    <Building className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className={`text-2xl font-black uppercase tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Varanasi</h3>
                                    <p className={`text-[10px] font-black uppercase tracking-widest text-blue-500`}>Regulatory & Growth Hub</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                {["Registered Office (HQ) India", "Strategic Operations", "Policy Compliance Unit", "Network Partnership Nodes"].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${isLight ? 'text-slate-400' : 'text-slate-600'}`} />
                                        <span className={`text-sm font-bold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </SpotlightCard>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={`py-24 relative overflow-hidden ${isLight ? 'bg-white' : 'bg-[#0b1221]'}`}>
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-gradient-to-b opacity-50 pointer-events-none ${isLight ? 'from-slate-100/50 to-transparent' : 'from-blue-900/10 to-transparent'}`} />
                <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center">
                    <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        Ready to Transform <br className="hidden md:block" /> Your Institution?
                    </h2>
                    <p className={`text-lg font-medium mb-12 max-w-2xl mx-auto ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                        Join us in upgrading to EduNiketan's secure infrastructure today.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/contact" className={`h-14 px-8 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl ${isLight ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/20'}`}>
                            Schedule Meeting
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link to="/contact" className={`h-14 px-8 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-95 border-2 ${isLight ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300' : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'}`}>
                            <Play className="w-4 h-4 fill-current" />
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
