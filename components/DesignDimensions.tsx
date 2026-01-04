
import React from 'react';
import { Zap, Shield, Eye, Cpu } from 'lucide-react';

const dimensions = [
  {
    title: "Aerodynamic Flow",
    subtitle: "Dimension 01: Performance",
    desc: "Utilizing fluid dynamics inspired by the GE90 engine, the AeroPur generates a laminar air column that cycles a 100m² room in under 6 minutes.",
    icon: <Zap className="text-blue-400" />,
    color: "from-blue-500/20 to-transparent"
  },
  {
    title: "Molecular Shield",
    subtitle: "Dimension 02: Health",
    desc: "Our HEPA-MAX Turbine doesn't just filter; it neutralizes. Silver-ion coated mesh destroys 99% of bacteria on contact.",
    icon: <Shield className="text-emerald-400" />,
    color: "from-emerald-500/20 to-transparent"
  },
  {
    title: "Aviation Aesthetic",
    subtitle: "Dimension 03: Design",
    desc: "Brushed aeronautical-grade aluminum housing. Every rivet and curve serves a purpose: reducing drag and looking stunning in any interior.",
    icon: <Eye className="text-purple-400" />,
    color: "from-purple-500/20 to-transparent"
  },
  {
    title: "Predictive Intelligence",
    subtitle: "Dimension 04: AI",
    desc: "Neural-link sensors predict pollution spikes based on local weather and indoor activity, adjusting thrust before you even notice the smell.",
    icon: <Cpu className="text-orange-400" />,
    color: "from-orange-500/20 to-transparent"
  }
];

const DesignDimensions: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.4em] text-blue-500 uppercase mb-4">Multi-Dimensional Engineering</h2>
          <h3 className="text-4xl md:text-6xl font-black">Four Pillars of <span className="text-gradient">Pure Air</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dimensions.map((dim, i) => (
            <div key={i} className={`group relative p-8 glass rounded-[2.5rem] border-white/5 bg-gradient-to-br ${dim.color} hover:border-white/20 transition-all duration-500`}>
              <div className="mb-6 p-4 glass rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {/* Fix: Cast icon to React.ReactElement<any> to resolve the 'size' property type error during cloning */}
                {React.cloneElement(dim.icon as React.ReactElement<any>, { size: 32 })}
              </div>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">{dim.subtitle}</span>
              <h4 className="text-2xl font-bold mt-2 mb-4">{dim.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{dim.desc}</p>
              
              <div className="mt-8 flex items-center gap-2 text-xs font-bold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                VIEW TECHNICAL DATA <Zap size={12} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignDimensions;
