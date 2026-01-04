
import React from 'react';
import { Fan, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Fan className="text-white" size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter">AEROPUR</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Revolutionizing indoor air quality through aerospace engineering and high-end design. The future of breathing is here.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Twitter size={18} /></a>
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Youtube size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-blue-400">Turbine X Series</a></li>
            <li><a href="#" className="hover:text-blue-400">Carbon Core Filters</a></li>
            <li><a href="#" className="hover:text-blue-400">Stealth Edition</a></li>
            <li><a href="#" className="hover:text-blue-400">AeroPur Pro App</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-blue-400">Our Story</a></li>
            <li><a href="#" className="hover:text-blue-400">Engineering Labs</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-400">Press Kit</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold">Newsletter</h4>
          <p className="text-sm text-slate-500">Get product updates and air quality tips delivered to your cockpit.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address"
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 p-2 rounded-lg hover:bg-blue-500 transition-colors">
              <Mail size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-medium tracking-widest uppercase">
        <p>© 2024 AEROPUR AEROSPACE CORP. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
