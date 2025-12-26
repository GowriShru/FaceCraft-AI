import React from 'react';
import { ScanFace } from 'lucide-react';

interface HeaderProps {
  onLogoClick: () => void;
  onGetStarted: () => void;
  onOpenHowItWorks: () => void;
  onOpenPricing: () => void;
  onOpenHelp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onLogoClick, 
  onGetStarted,
  onOpenHowItWorks, 
  onOpenPricing, 
  onOpenHelp 
}) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3">
        <div 
          className="flex items-center gap-3 cursor-pointer group select-none" 
          onClick={onLogoClick}
          aria-label="Facecraft AI Home"
          role="button"
        >
          <div className="relative">
            {/* Pulsing background glow */}
            <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 animate-glow"></div>
            
            <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-500 overflow-hidden">
              {/* Animated Scan Line */}
              <div className="animate-scan"></div>
              
              <ScanFace size={26} strokeWidth={2.5} className="relative z-0" />
            </div>
          </div>
          
          <span className="text-2xl text-slate-900 font-cooper tracking-tight flex items-baseline gap-1">
            <span className="group-hover:text-blue-600 transition-colors duration-300">Facecraft</span>
            <span className="text-blue-600 text-3xl leading-none text-shimmer">AI</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <button 
            onClick={onOpenHowItWorks}
            className="hover:text-blue-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all"
          >
            How it works
          </button>
          <button 
            onClick={onOpenPricing}
            className="hover:text-blue-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all"
          >
            Pricing
          </button>
          <button 
            onClick={onOpenHelp}
            className="hover:text-blue-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all"
          >
            Help
          </button>
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <button 
            onClick={onGetStarted}
            className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-all shadow-md hover:shadow-lg active:scale-95 text-xs uppercase tracking-wider"
          >
            Get Started
          </button>
        </nav>
      </div>
    </header>
  );
};