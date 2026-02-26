import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Building,
    Globe,
    MessageSquare,
    ChevronRight,
    ExternalLink,
    ArrowRight,
    CheckCircle2
} from 'lucide-react';
import SpotlightCard from "../components/SpotlightCard";
import Footer from "../components/footer";
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
    const { theme } = useTheme();
    const isLight = theme === 'light';
    const [formData, setFormData] = React.useState({
        name: '',
        institution: '',
        email: '',
        type: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [isSubmitted, setIsSubmitted] = React.useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', institution: '', email: '', type: '', message: '' });
    };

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
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className={`min-h-screen transition-colors duration-500 ${isLight ? 'bg-slate-50' : 'bg-[#020617]'}`}>

            {/* Premium Hero Section */}
            <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden ${isLight ? 'bg-slate-50' : 'bg-[#020617] mesh-gradient'}`}>
                {/* Background Effects */}
                <div className={`absolute inset-0 ${isLight ? 'opacity-60 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-100/50 via-transparent to-transparent' : 'opacity-40'}`} />
                <div className={`absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t ${isLight ? 'from-slate-50' : 'from-[#020617]'} to-transparent`} />

                <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold mb-8 backdrop-blur-md shadow-lg ${isLight ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-blue-500/10' : 'bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-blue-500/5'}`}>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            <span className="tracking-wide uppercase text-xs">24/7 Global Support</span>
                        </div>

                        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-balance drop-shadow-2xl ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            Get in <span className="text-gradient inline-block" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Touch</span>.
                        </h1>

                        <p className={`text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto text-pretty ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                            Ready to transform your institution? Reach out to our founding team for
                            <span className={`mx-2 italic font-serif ${isLight ? 'text-blue-600' : 'text-blue-400'}`}>elite</span>
                            infrastructure solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Contact Grid */}
            <section className={`py-20 relative z-10 ${isLight ? 'bg-slate-50' : 'bg-[#020617]'}`}>
                <div className="max-w-[1280px] mx-auto px-6">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
                    >

                        {/* Contact Form Card */}
                        <motion.div variants={itemVariants} className="lg:col-span-7">
                            <SpotlightCard
                                variant="standard"
                                dark={!isLight}
                                className={`h-full !p-8 md:!p-12 relative overflow-hidden ${isLight ? 'shadow-2xl shadow-blue-900/5 border-slate-200 bg-white' : 'shadow-2xl shadow-black border-white/10 bg-[#0a1a2f]/80 backdrop-blur-xl'}`}
                            >
                                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none ${isLight ? 'bg-blue-500/10' : 'bg-blue-500/20'}`} />

                                <div className="flex items-center gap-5 mb-10 relative">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${isLight ? 'bg-blue-600 text-white shadow-blue-500/30' : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-blue-500/20'}`}>
                                        <MessageSquare className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h2 className={`text-3xl font-black tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>Direct Inquiry</h2>
                                        <p className={`text-sm font-bold tracking-wider uppercase mt-1 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Priority Response</p>
                                    </div>
                                </div>

                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center h-96 text-center space-y-6"
                                    >
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center ${isLight ? 'bg-green-100 text-green-600' : 'bg-green-500/10 text-green-400'}`}>
                                            <CheckCircle2 className="w-10 h-10" />
                                        </div>
                                        <div>
                                            <h3 className={`text-2xl font-black uppercase tracking-tight mb-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>Message Sent!</h3>
                                            <p className={`text-sm font-bold max-w-xs mx-auto ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                                Thank you for reaching out. Our team will get back to you within 24 hours.
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => setIsSubmitted(false)}
                                            className={`px-8 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                                        >
                                            Send Another
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6 relative">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2 group">
                                                <label className={`text-xs font-black uppercase tracking-widest ml-1 transition-colors ${isLight ? 'text-slate-500 group-focus-within:text-blue-600' : 'text-slate-400 group-focus-within:text-blue-400'}`}>Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="John Doe"
                                                    className={`w-full h-14 rounded-2xl px-6 text-sm font-bold transition-all duration-300 outline-none border-2
                                                ${isLight
                                                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:bg-white placeholder:text-slate-400'
                                                            : 'bg-[#020617]/50 border-white/10 text-white focus:border-blue-500/50 focus:bg-[#020617] placeholder:text-slate-500'
                                                        }`} />
                                            </div>
                                            <div className="space-y-2 group">
                                                <label className={`text-xs font-black uppercase tracking-widest ml-1 transition-colors ${isLight ? 'text-slate-500 group-focus-within:text-blue-600' : 'text-slate-400 group-focus-within:text-blue-400'}`}>Institution Name</label>
                                                <input
                                                    type="text"
                                                    name="institution"
                                                    value={formData.institution}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="University of..."
                                                    className={`w-full h-14 rounded-2xl px-6 text-sm font-bold transition-all duration-300 outline-none border-2
                                                ${isLight
                                                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:bg-white placeholder:text-slate-400'
                                                            : 'bg-[#020617]/50 border-white/10 text-white focus:border-blue-500/50 focus:bg-[#020617] placeholder:text-slate-500'
                                                        }`} />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2 group">
                                                <label className={`text-xs font-black uppercase tracking-widest ml-1 transition-colors ${isLight ? 'text-slate-500 group-focus-within:text-blue-600' : 'text-slate-400 group-focus-within:text-blue-400'}`}>Work Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="john@university.edu"
                                                    className={`w-full h-14 rounded-2xl px-6 text-sm font-bold transition-all duration-300 outline-none border-2
                                                ${isLight
                                                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:bg-white placeholder:text-slate-400'
                                                            : 'bg-[#020617]/50 border-white/10 text-white focus:border-blue-500/50 focus:bg-[#020617] placeholder:text-slate-500'
                                                        }`} />
                                            </div>
                                            <div className="space-y-2 group">
                                                <label className={`text-xs font-black uppercase tracking-widest ml-1 transition-colors ${isLight ? 'text-slate-500 group-focus-within:text-blue-600' : 'text-slate-400 group-focus-within:text-blue-400'}`}>Institution Type</label>
                                                <select
                                                    name="type"
                                                    value={formData.type}
                                                    onChange={handleChange}
                                                    required
                                                    className={`w-full h-14 rounded-2xl px-6 text-sm font-bold transition-all duration-300 outline-none border-2 appearance-none cursor-pointer
                                                ${isLight
                                                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:bg-white'
                                                            : 'bg-[#020617]/50 border-white/10 text-slate-300 focus:border-blue-500/50 focus:bg-[#020617]'
                                                        }`}>
                                                    <option value="">Select Type</option>
                                                    <option value="university">University</option>
                                                    <option value="college">College</option>
                                                    <option value="corporate">Corporate</option>
                                                    <option value="govt">Govt Organization</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2 group">
                                            <label className={`text-xs font-black uppercase tracking-widest ml-1 transition-colors ${isLight ? 'text-slate-500 group-focus-within:text-blue-600' : 'text-slate-400 group-focus-within:text-blue-400'}`}>Message</label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                placeholder="How can our infrastructure support you?" rows="5"
                                                className={`w-full rounded-[2rem] p-6 text-sm font-bold transition-all duration-300 outline-none border-2 resize-none
                                            ${isLight
                                                        ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:bg-white placeholder:text-slate-400'
                                                        : 'bg-[#020617]/50 border-white/10 text-white focus:border-blue-500/50 focus:bg-[#020617] placeholder:text-slate-500'
                                                    }`}
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className={`w-full h-16 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3 transition-all duration-300 group disabled:opacity-70 disabled:cursor-not-allowed
                                        ${isLight
                                                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/30'
                                                    : 'bg-white text-slate-900 hover:bg-blue-50 shadow-white/10'
                                                }`}>
                                            {isSubmitting ? 'Sending...' : 'Send Proposal'}
                                            {!isSubmitting && <Send className={`w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1`} />}
                                        </button>
                                    </form>
                                )}
                            </SpotlightCard>
                        </motion.div>

                        {/* Contact Info Sidebar */}
                        <div className="lg:col-span-5 space-y-8">

                            {/* Founder Card */}
                            <motion.div variants={itemVariants}>
                                <SpotlightCard variant="standard" dark={!isLight} className={`!p-10 relative group overflow-hidden ${isLight ? 'shadow-xl shadow-blue-900/5 bg-white border-slate-200' : 'shadow-2xl shadow-black border-white/10 bg-[#0a1a2f]/80 backdrop-blur-xl'}`}>
                                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[100px] transition-colors ${isLight ? 'bg-blue-100/50' : 'bg-blue-500/10'}`} />
                                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600 mb-8">Executive Contact</h3>
                                    <div className="flex items-center gap-5 mb-8">
                                        <div className={`w-20 h-20 rounded-2xl overflow-hidden border-2 ${isLight ? 'border-white shadow-lg' : 'border-white/10 shadow-black/20'}`}>
                                            <img src="/images/souvik.jpg-removebg-preview.png" alt="Souvik" className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000"; }} />
                                        </div>
                                        <div>
                                            <h4 className={`text-xl font-black tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>Souvik Gupta</h4>
                                            <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Founder & CEO</p>
                                            <div className="flex gap-1 mt-2">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <div key={i} className="w-1 h-1 rounded-full bg-blue-500" />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`space-y-4 pt-6 border-t ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                                        <a href="mailto:contact@eduniketanpvtltd.com" className="flex items-center gap-4 group/item cursor-pointer">
                                            <div className={`p-2 rounded-lg transition-colors ${isLight ? 'bg-blue-50 text-blue-600 group-hover/item:bg-blue-100' : 'bg-white/5 text-blue-400 group-hover/item:bg-white/10'}`}>
                                                <Mail className="w-4 h-4" />
                                            </div>
                                            <span className={`text-[10px] font-black tracking-widest transition-colors ${isLight ? 'text-slate-600 group-hover/item:text-blue-600' : 'text-slate-400 group-hover/item:text-blue-400'}`}>contact@eduniketanpvtltd.com</span>
                                        </a>
                                        <a href="tel:+919800924207" className="flex items-center gap-4 group/item cursor-pointer">
                                            <div className={`p-2 rounded-lg transition-colors ${isLight ? 'bg-blue-50 text-blue-600 group-hover/item:bg-blue-100' : 'bg-white/5 text-blue-400 group-hover/item:bg-white/10'}`}>
                                                <Phone className="w-4 h-4" />
                                            </div>
                                            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isLight ? 'text-slate-600 group-hover/item:text-blue-600' : 'text-slate-400 group-hover/item:text-blue-400'}`}>+91 98009 24207</span>
                                        </a>
                                    </div>
                                </SpotlightCard>
                            </motion.div>

                            {/* Location Cards */}
                            <motion.div variants={itemVariants}>
                                <SpotlightCard variant="standard" dark={!isLight} className={`!p-10 ${isLight ? 'bg-white border-slate-200 shadow-xl shadow-blue-900/5' : 'bg-[#0a2039]/40 border-white/5'}`}>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${isLight ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
                                            <Building className="w-5 h-5" />
                                        </div>
                                        <h3 className={`text-xl font-black tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>Offices</h3>
                                    </div>
                                    <div className="space-y-8">
                                        <div className="flex gap-5 group">
                                            <MapPin className={`w-5 h-5 shrink-0 mt-1 transition-colors ${isLight ? 'text-slate-400 group-hover:text-blue-600' : 'text-slate-600 group-hover:text-blue-400'}`} />
                                            <div>
                                                <p className={`text-sm font-black uppercase tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Varanasi, UP</p>
                                                <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>Registered Office • 221208</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-5 group">
                                            <Globe className={`w-5 h-5 shrink-0 mt-1 transition-colors ${isLight ? 'text-slate-400 group-hover:text-blue-600' : 'text-slate-600 group-hover:text-blue-400'}`} />
                                            <div>
                                                <p className={`text-sm font-black uppercase tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Chandigarh Hub</p>
                                                <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>R&D Center • Infrastructure Ops</p>
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>

                            {/* Links Card */}
                            <motion.div variants={itemVariants}>
                                <SpotlightCard variant="standard" dark={!isLight} className={`!p-8 ${isLight ? 'bg-white border-slate-200 shadow-xl shadow-blue-900/5' : 'bg-[#0a2039]/40 border-white/5'}`}>
                                    <ul className="space-y-4">
                                        {[
                                            "Schedule Technical Demo",
                                            "Partnership Inquiries",
                                            "Support Documentation"
                                        ].map((link, i) => (
                                            <li key={i}>
                                                <a href="#" className={`flex items-center justify-between text-[10px] font-black uppercase tracking-widest group p-3 rounded-xl transition-all
                                                    ${isLight
                                                        ? 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                                        : 'text-slate-400 hover:text-blue-400 hover:bg-white/5'
                                                    }`}>
                                                    {link}
                                                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </SpotlightCard>
                            </motion.div>

                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
