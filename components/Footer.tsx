import React from 'react';
import { Heart } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenCookies: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms, onOpenCookies }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-8 mt-auto border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2 text-slate-500 font-medium text-sm sm:text-base">
          <span>&copy; {currentYear}</span>
          <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
          <span className="font-bold text-slate-800 tracking-tight">Gowrichellam</span>
          <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
        </div>
        
        <div className="flex gap-6 text-xs text-slate-400 font-medium">
          <button onClick={onOpenPrivacy} className="hover:text-blue-600 transition-colors">Privacy Policy</button>
          <button onClick={onOpenTerms} className="hover:text-blue-600 transition-colors">Terms of Service</button>
          <button onClick={onOpenCookies} className="hover:text-blue-600 transition-colors">Cookie Policy</button>
        </div>
      </div>
    </footer>
  );
};