import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, CheckCircle } from 'lucide-react';
import AnimateNumber from './AnimateNumber';
import { useTheme } from '../context/ThemeContext';

export default function Validation() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <section className={`py-24 relative overflow-hidden ${isLight ? 'bg-white' : 'bg-[#0a1a2f]'}`}>
      <div className="max-w-[1280px] mx-auto px-6">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`text-4xl md:text-5xl font-black mb-4 tracking-tight uppercase ${isLight ? 'text-[#0a1a2f]' : 'text-white'}`}
          >
            Proven at Scale
          </motion.h2>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`relative rounded-[3rem] p-8 md:p-16 overflow-hidden shadow-2xl ${isLight ? 'bg-[#f8fafc] border border-blue-100 shadow-blue-500/5' : 'bg-white/5 border border-white/10 shadow-black/20'}`}
        >
          {/* Decorative Background Element */}
          {/* <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" /> */}

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">

            {/* University Branding */}
            <div className="w-full space-y-8 text-center lg:text-left">
              <div className="flex flex-col md:flex-row items-center gap-8 justify-center lg:justify-start">
                <div className={`w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] p-6 flex items-center justify-center shadow-lg ${isLight ? 'bg-white border border-blue-100 shadow-blue-500/5' : 'bg-white/10 border border-white/10 shadow-black/10'}`}>
                  <img
                    src="/images/LPU-Icon-Logo.jpg"
                    alt="LPU Logo"
                    className="w-full h-auto object-contain brightness-110"
                    onError={(e) => {
                      e.target.src = "https://www.lpu.in/images/logo.png";
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className={`text-3xl font-black mb-3 tracking-tight uppercase ${isLight ? 'text-[#0a1a2f]' : 'text-white'}`}>
                    Lovely Professional University
                  </h3>
                  <div className="flex items-center justify-center lg:justify-start gap-2 text-gray-400 font-medium">
                    <Award className="w-5 h-5 text-blue-500" />
                    <span>Premier Institutional Partner</span>
                  </div>
                  <p className="text-gray-500 mt-4 text-sm font-semibold max-w-sm mx-auto lg:mx-0">
                    Jalandhar - Delhi G.T. Road, Phagwara, Punjab (India) - 144411
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-blue-600 p-6 rounded-3xl flex items-center gap-4 shadow-lg shadow-blue-500/20">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white/60 uppercase tracking-widest">Reliability</p>
                    <p className="text-lg font-black text-white leading-none">Zero Failures</p>
                  </div>
                </div>
                <div className={`p-6 rounded-3xl flex items-center gap-4 ${isLight ? 'bg-slate-100 border border-slate-200' : 'bg-[#0a1a2f] border border-white/5'}`}>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isLight ? 'bg-indigo-50 border border-indigo-100' : 'bg-white/5 border border-white/10'}`}>
                    <Users className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className={`text-sm font-bold uppercase tracking-widest ${isLight ? 'text-slate-400' : 'text-gray-400'}`}>Pilot Scale</p>
                    <p className={`text-lg font-black leading-none ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      <AnimateNumber value="300" suffix="+" /> Test Users
                    </p>
                  </div>
                </div>
              </div>
            </div>



          </div>
        </motion.div>

      </div>
    </section >
  );
}
