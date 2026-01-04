
import React, { useState } from 'react';
import { Menu, X, Fan } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass border-b' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center animate-spin-slow">
            <Fan className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter">AEROPUR</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#" className="hover:text-blue-400 transition-colors">HOME</a>
          <a href="#story" className="hover:text-blue-400 transition-colors">TECHNOLOGY</a>
          <a href="#specs" className="hover:text-blue-400 transition-colors">SPECS</a>
          <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
          <button className="px-6 py-2 bg-white text-slate-950 rounded-full hover:bg-blue-500 hover:text-white transition-all font-bold">
            GET STARTED
          </button>
        </nav>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-t p-6 animate-in slide-in-from-top fade-in duration-300">
          <div className="flex flex-col gap-6 text-lg font-bold">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>HOME</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)}>TECHNOLOGY</a>
            <a href="#specs" onClick={() => setMobileMenuOpen(false)}>SPECS</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <button className="w-full py-4 bg-blue-600 rounded-xl">BUY NOW</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
