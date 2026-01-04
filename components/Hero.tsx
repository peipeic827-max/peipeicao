
import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Mockup */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-slate-950 z-10" />
        <img 
          src="https://picsum.photos/id/111/1920/1080?grayscale" 
          alt="AeroPur Background" 
          className="w-full h-full object-cover scale-105 blur-sm"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-sm font-medium mb-8 animate-bounce">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          Pre-orders Open for 2025 Model
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[0.9]">
          TURBINE <br/>
          <span className="text-gradient">PURE AIR</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Harnessing Mach 1 aerodynamic efficiency to purify your environment. Shaped for performance, engineered for silence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group w-full sm:w-auto px-8 py-5 bg-white text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all duration-300">
            EXPERIENCE THE FLOW
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-5 glass border border-white/20 rounded-2xl font-bold hover:bg-white/10 transition-all">
            WATCH FILM
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs uppercase tracking-[0.3em]">Scroll to Discover</span>
        <ChevronDown className="animate-bounce" size={24} />
      </div>
    </section>
  );
};

export default Hero;
