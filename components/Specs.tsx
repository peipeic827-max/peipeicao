
import React from 'react';

const Specs: React.FC = () => {
  const specs = [
    { label: 'CADR (Smoke)', value: '1,200', unit: 'm³/h' },
    { label: 'Max Thrust Power', value: '120', unit: 'Watts' },
    { label: 'Operational Noise', value: '21 - 54', unit: 'dB' },
    { label: 'Filtration Efficiency', value: '99.97', unit: '%' },
    { label: 'Dimensions', value: '540 x 320 x 320', unit: 'mm' },
    { label: 'Weight', value: '8.4', unit: 'kg' },
    { label: 'Connectivity', value: 'Wi-Fi 6 / BT 5.2', unit: '' },
    { label: 'Sensor Suite', value: 'Laser PM2.5 / VOC / CO2', unit: '' },
  ];

  return (
    <section id="specs" className="py-24 max-w-7xl mx-auto px-6">
      <div className="glass p-8 md:p-16 rounded-[3rem] border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px]" />
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-black mb-6">Technical <br/>Specifications</h2>
            <p className="text-slate-400 mb-8">Detailed engineering data for those who demand precision.</p>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Current Status</span>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-bold">System Nominal</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
            {specs.map((spec, i) => (
              <div key={i} className="group border-b border-white/5 pb-4">
                <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">{spec.label}</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black group-hover:text-blue-400 transition-colors">{spec.value}</span>
                  <span className="text-slate-500 font-medium">{spec.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specs;
