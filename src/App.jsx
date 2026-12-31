import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodingProfiles from './components/CodingProfiles';
import TerminalBox from './components/TerminalBox';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {loading && <Loader setLoading={setLoading} />}
      </AnimatePresence>

      {!loading && (
        <div className="app-fade-in app-shell">
          {/* Distressed urban concrete wall, scratches, worn marks, diagonal streaks */}
          <div className="urban-wall-bg" aria-hidden="true">
            <svg className="urban-scratches-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
              <defs>
                <filter id="concrete-noise" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.018 0.045" numOctaves="4" seed="11" result="mottle" />
                  <feColorMatrix
                    type="matrix"
                    values="0.2 0 0 0 0.06  0 0.25 0 0 0.1  0 0 0.28 0 0.12  0 0 0 0.42 0"
                    in="mottle"
                  />
                </filter>
              </defs>
              <rect width="1440" height="900" filter="url(#concrete-noise)" />
              {/* Fine weathered scratches & worn plaster cracks */}
              <g stroke="#F5F5F5" strokeLinecap="round" fill="none">
                <path d="M90 120 L145 148 L178 142" strokeOpacity="0.08" strokeWidth="1.2" />
                <path d="M320 40 L295 160 L306 235" strokeOpacity="0.06" strokeWidth="1" />
                <path d="M1110 80 L1190 190 L1220 265 L1255 280" strokeOpacity="0.07" strokeWidth="1.1" />
                <path d="M840 620 L920 595 L985 612" strokeOpacity="0.08" strokeWidth="1" />
                <path d="M210 680 L285 735 L330 725" strokeOpacity="0.065" strokeWidth="1.1" />
                <path d="M620 290 L680 315 L710 355" strokeOpacity="0.055" strokeWidth="0.9" />
                <path d="M1280 510 L1390 485" strokeOpacity="0.07" strokeWidth="1.2" />
                <path d="M40 430 L125 462" strokeOpacity="0.06" strokeWidth="0.9" />
                <path d="M510 780 L595 815 L635 808" strokeOpacity="0.06" strokeWidth="1" />
                <path d="M1010 320 L1045 365 L1038 410" strokeOpacity="0.05" strokeWidth="0.9" />
              </g>
              {/* Darker recessed crack/scuff marks */}
              <g stroke="#101C20" strokeLinecap="round" fill="none">
                <path d="M240 280 L305 340 L290 410" strokeOpacity="0.32" strokeWidth="1.6" />
                <path d="M980 120 L1035 165 L1085 152" strokeOpacity="0.28" strokeWidth="1.4" />
                <path d="M1160 660 L1215 720 L1195 790" strokeOpacity="0.32" strokeWidth="1.6" />
                <path d="M430 560 L488 615" strokeOpacity="0.24" strokeWidth="1.2" />
                <path d="M740 85 L775 185 L762 240" strokeOpacity="0.26" strokeWidth="1.3" />
              </g>
              {/* Faded diagonal worn concrete streaks */}
              <g stroke="#A8DCEB" strokeOpacity="0.035" strokeWidth="28">
                <line x1="-120" y1="760" x2="620" y2="-100" />
                <line x1="380" y1="1020" x2="1120" y2="-80" />
              </g>
              <g stroke="#F5F5F5" strokeOpacity="0.028" strokeWidth="14">
                <line x1="220" y1="1000" x2="960" y2="-60" />
                <line x1="860" y1="980" x2="1560" y2="120" />
              </g>
            </svg>
          </div>
          <div className="film-grain" aria-hidden="true" />
          <div className="urban-vignette" aria-hidden="true" />
          <div className="light-specks" aria-hidden="true">
            <span className="speck sp1" />
            <span className="speck sp2" />
            <span className="speck sp3" />
            <span className="speck sp4" />
            <span className="speck sp5" />
            <span className="speck sp6" />
            <span className="speck sp7" />
            <span className="speck sp8" />
            <span className="speck sp9" />
            <span className="speck sp10" />
            <span className="speck sp11" />
            <span className="speck sp12" />
          </div>
          <ScrollProgress />
          <CustomCursor />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <CodingProfiles />
            <TerminalBox />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </MotionConfig>
  );
}
