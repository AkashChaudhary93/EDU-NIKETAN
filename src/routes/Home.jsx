import React from "react";
import Herosection from "../components/heroSection";
import Statement from "../components/statement";
import Capabilities from "../components/capabilities";
import Validation from "../components/validation";
import Comlocation from "../components/comLocation";
import Footer from "../components/footer";
import ScrollSection from "../components/ScrollSection";
import { useTheme } from "../context/ThemeContext";

function Home() {
    const { theme } = useTheme();
    const isLight = theme === 'light';

    return (
        <>

            <Herosection />
            <ScrollSection>
                <div className={`w-full py-16 md:py-24 px-6 ${isLight ? 'bg-white border-y border-slate-100' : 'bg-[#0a1a2f] relative z-10'}`}>
                    <div className="max-w-[1280px] mx-auto text-center md:text-left">
                        <h2 className={`text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.15] md:leading-[1.1] ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            Building the <br className="hidden md:block" />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 animate-text-shimmer bg-[length:200%_auto] inline-block mt-2">
                                Future of Education
                            </span>
                        </h2>
                    </div>
                </div>
            </ScrollSection>

            <ScrollSection>
                <Capabilities />
            </ScrollSection>

            <ScrollSection>
                <Validation />
            </ScrollSection>

            <ScrollSection>
                <Comlocation />
            </ScrollSection>

            <Footer />
        </>
    )
}
export default Home;
