
import React from 'react';
import { ShieldCheck, Fan, Smartphone, Volume2, Wind, Zap } from 'lucide-react';

const features = [
  {
    id: 'f1',
    title: 'Aerodynamic Vortex',
    description: 'Our proprietary blade design creates a focused air column that reaches every corner of the room, eliminating dead zones where dust settles.',
    icon: <Wind className="text-blue-500" />,
    image: 'https://picsum.photos/id/12/800/600'
  },
  {
    id: 'f2',
    title: 'HEPA-13 Turbine Core',
    description: 'A 360-degree cylindrical filter with multi-stage medical grade HEPA-13 and activated carbon layers traps 99.97% of particles down to 0.1 microns.',
    icon: <ShieldCheck className="text-purple-500" />,
    image: 'https://picsum.photos/id/15/800/600'
  },
  {
    id: 'f3',
    title: 'Silent Thrust Technology',
    description: 'At night, AeroPur enters Stealth Mode. Noise levels drop to 21dB - quieter than a whisper, but still providing optimal circulation.',
    icon: <Volume2 className="text-emerald-500" />,
    image: 'https://picsum.photos/id/18/800/600'
  },
  {
    id: 'f4',
    title: 'Cockpit Control',
    description: 'Integrated iOS and Android app allows for real-time air quality monitoring, filter life tracking, and thrust adjustment from anywhere.',
    icon: <Smartphone className="text-orange-500" />,
    image: 'https://picsum.photos/id/20/800/600'
  }
];

const FeatureSection: React.FC = () => {
  return (
    <div className="bg-slate-900/50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-6">Built for <span className="text-gradient">Maximum Thrust</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Engineering excellence meets modern aesthetics. Every curve is optimized for air passage.
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, idx) => (
            <div key={feature.id} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-24`}>
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-xl">
                  {/* Fix: Cast icon to React.ReactElement<any> to resolve the 'size' property type error during cloning */}
                  {React.cloneElement(feature.icon as React.ReactElement<any>, { size: 32 })}
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold">{feature.title}</h3>
                <p className="text-lg text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
                <button className="flex items-center gap-2 font-bold text-blue-400 hover:text-blue-300 transition-colors">
                  LEARN MORE <Wind size={16} />
                </button>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-video glass rounded-3xl overflow-hidden shadow-2xl relative group">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
