import React from 'react';
import { X, Upload, Maximize, Wand2, Sparkles, Download, CheckCircle2 } from 'lucide-react';
import { Button } from '../Button';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const steps = [
    {
      icon: <Upload className="text-blue-600" />,
      title: "1. Upload",
      desc: "Start by uploading your clear portrait photo. For best results, use a well-lit environment with a plain background."
    },
    {
      icon: <Maximize className="text-blue-600" />,
      title: "2. Select Size",
      desc: "Choose from international standards like US Passport (2x2\"), UK/EU (35x45mm), or set custom dimensions."
    },
    {
      icon: <Wand2 className="text-blue-600" />,
      title: "3. AI Edit",
      desc: "Automatically remove backgrounds, adjust brightness, or change colors. Our AI ensures compliance with official standards."
    },
    {
      icon: <Sparkles className="text-blue-600" />,
      title: "4. Outfit Swap",
      desc: "Customize your look with a range of professional attire including suits, blazers, and hijab options."
    },
    {
      icon: <Download className="text-blue-600" />,
      title: "5. Download",
      desc: "Get a compressed 50KB JPG for online portals or a high-res A4/4x6 print sheet for physical copies."
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">How to Make Passport Photos</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-8">
          <div className="grid gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-12 h-12 shrink-0 bg-blue-50 rounded-xl flex items-center justify-center">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-500" />
              Key Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Custom Size Selection (mm, cm, in)",
                "Automatic Background Removal",
                "Professional Outfit Swapping",
                "A4 & 4x6 Sheet Layouts",
                "50KB Compression for Portals",
                "High DPI Print Quality"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <Button onClick={onClose} className="w-full">Got it, Let's Start</Button>
        </div>
      </div>
    </div>
  );
};