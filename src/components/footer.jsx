import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Twitter, Github, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <footer className={`relative overflow-hidden border-t transition-colors duration-300 ${isLight ? 'bg-slate-50 border-gray-200' : 'bg-[#0a1a2f] border-white/5'}`}>

      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${isLight ? 'bg-blue-200/40' : 'bg-blue-600/10'}`} />
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${isLight ? 'bg-cyan-200/30' : 'bg-cyan-500/5'}`} />
      </div>

      {/* CTA Section */}
      <div className={`footer-cta relative z-10 border-b ${isLight ? 'bg-white border-gray-200' : 'border-white/10'}`}>
        <div className="max-w-[1280px] mx-auto px-6 py-20 text-center">
          <h2 className={`text-4xl md:text-5xl font-black mb-8 tracking-tight uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>Ready to Transform Your Institution?</h2>
          <p className={`text-xl mb-10 max-w-2xl mx-auto ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
            join us for upgrading to EduNiketan's secure infrastructure today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-blue-600 rounded-xl text-white font-bold flex items-center gap-2 hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-600/20">
              Schedule Meeting <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className={`px-8 py-4 border rounded-xl font-bold transition-all flex items-center gap-2 ${isLight ? 'bg-white text-slate-900 border-slate-200 shadow-sm hover:bg-slate-50' : 'bg-white text-slate-900 border-white hover:bg-blue-50'}`}>
              <Play className="w-4 h-4 fill-current" /> Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className={`text-2xl font-black tracking-widest uppercase ${isLight ? 'text-slate-900' : 'text-white'}`}>
              EduNiketan
            </Link>
            <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
              The premier provider of secure digital infrastructure and elite educational services including EduCode™.
              Revolutionizing Indian education through technology.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${isLight ? 'bg-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white' : 'bg-white/5 text-gray-400 hover:bg-blue-600 hover:text-white'}`}>
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className={`font-bold mb-6 uppercase tracking-wider text-sm ${isLight ? 'text-slate-900' : 'text-white'}`}>Company</h4>
            <ul className="space-y-4">
              {[
                { label: "About Us", to: "/about" },
                { label: "Careers", to: "/careers" },
                { label: "Contact", to: "/contact" }
              ].map((link, j) => (
                <li key={j}>
                  <Link to={link.to} className={`text-sm hover:text-blue-500 transition-colors ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className={`font-bold mb-6 uppercase tracking-wider text-sm ${isLight ? 'text-slate-900' : 'text-white'}`}>Products</h4>
            <ul className="space-y-4">
              {[
                { label: "EduCode", to: "/products" },
                { label: "EduLive", to: "/products" },
                { label: "Documentation", href: "#" },
                { label: "Security Roadmap", href: "#" }
              ].map((link, j) => (
                <li key={j}>
                  {link.to ? (
                    <Link to={link.to} className={`text-sm hover:text-blue-500 transition-colors ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className={`text-sm hover:text-blue-500 transition-colors ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className={`font-bold mb-6 uppercase tracking-wider text-sm ${isLight ? 'text-slate-900' : 'text-white'}`}>Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">✉</span>
                <span className={`text-sm ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>contact@eduniketanpvtltd.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">📞</span>
                <span className={`text-sm ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>+91 98009 24207</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">📍</span>
                <span className={`text-sm ${isLight ? 'text-slate-500' : 'text-gray-400'}`}>
                  Registered: Varanasi, UP<br />
                  Operational: Chandigarh
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
          <p className={`text-sm font-semibold ${isLight ? 'text-slate-500' : 'text-gray-500'}`}>
            © 2026 EduNiketan Private Limited. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Compliance"].map((item, i) => (
              <a key={i} href="#" className={`text-sm font-semibold hover:text-blue-500 transition-colors ${isLight ? 'text-slate-500' : 'text-gray-500'}`}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
