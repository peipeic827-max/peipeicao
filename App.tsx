
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import DesignDimensions from './components/DesignDimensions';
import Specs from './components/Specs';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import AIChat from './components/AIChat';
import Header from './components/Header';
import Footer from './components/Footer';
import { Wind, Activity, Zap, ShieldAlert, Thermometer, Droplets } from 'lucide-react';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      <Header isScrolled={isScrolled} />
      
      <main>
        {/* Screen 1: Hero */}
        <Hero />

        {/* Screen 2: Brand Story / Intro */}
        <section id="story" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-500 font-semibold tracking-wider uppercase text-sm">AeroPur Engineering</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6 leading-tight">
                Inspired by the <span className="text-gradient">Power of Jet Engines</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Why a jet engine? Because clean air needs velocity. We've redesigned the air purifier from the ground up, utilizing the aerodynamic principles of a turbofan to create a powerful vortex that circulates air 10x faster than traditional flat-panel purifiers.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 glass rounded-2xl flex items-center gap-3">
                  <Wind className="text-blue-400" size={24} />
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Flow Rate</div>
                    <div className="font-black text-xl">1200 m³/h</div>
                  </div>
                </div>
                <div className="p-4 glass rounded-2xl flex items-center gap-3">
                  <Activity className="text-purple-400" size={24} />
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Reach</div>
                    <div className="font-black text-xl">150 m²</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800" 
                alt="Jet Engine Technology" 
                className="relative rounded-2xl shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </section>

        {/* Screen 3-5: Design Dimensions */}
        <DesignDimensions />

        {/* Screen 6-12: Feature Waterfall */}
        <FeatureSection />

        {/* Screen 13-14: Sensor Dashboard Mockup */}
        <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass p-12 rounded-[3rem] border-white/5 flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1">
                <h2 className="text-4xl font-black mb-6">Real-Time <br/><span className="text-gradient">Telemetry Dashboard</span></h2>
                <p className="text-slate-400 text-lg mb-10">Monitor your air quality with the precision of an air traffic controller. Every particle counted, every molecule tracked.</p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'PM 2.5', val: '004', icon: <ShieldAlert size={16} />, color: 'text-emerald-400' },
                    { label: 'CO2', val: '412', icon: <Activity size={16} />, color: 'text-blue-400' },
                    { label: 'Temp', val: '22°C', icon: <Thermometer size={16} />, color: 'text-orange-400' },
                    { label: 'Humidity', val: '45%', icon: <Droplets size={16} />, color: 'text-purple-400' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2 ${stat.color}`}>
                        {stat.icon} {stat.label}
                      </div>
                      <div className="text-3xl font-black">{stat.val}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full max-w-md">
                <div className="relative aspect-square glass rounded-full border-[12px] border-white/5 flex items-center justify-center animate-pulse-slow">
                  <div className="absolute inset-0 rounded-full border border-blue-500/20 scale-110"></div>
                  <div className="absolute inset-0 rounded-full border border-blue-500/10 scale-125"></div>
                  <div className="text-center">
                    <div className="text-6xl font-black text-gradient">GOOD</div>
                    <div className="text-sm font-bold text-slate-500 mt-2">AIR INDEX</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 15-18: Technical Specs */}
        <Specs />

        {/* Screen 19-21: Gallery */}
        <Gallery />

        {/* Screen 22: FAQ (Specifically placed as requested) */}
        <FAQ />

        {/* Screen 23: CTA Final */}
        <section className="py-32 bg-slate-950 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9]">READY FOR <br/><span className="text-gradient">TAKEOFF?</span></h2>
            <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto">Limited production runs. Reserve your AeroPur Carbon Edition and breathe like never before.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-12 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black text-xl transition-all transform hover:scale-105 shadow-2xl shadow-blue-500/20">
                PRE-ORDER NOW
              </button>
              <button className="px-12 py-5 glass border border-white/10 hover:bg-white/10 rounded-2xl font-black text-xl transition-all">
                BOOK A DEMO
              </button>
            </div>
          </div>
        </section>
      </main>

      <AIChat />
      <Footer />
    </div>
  );
};

export default App;
