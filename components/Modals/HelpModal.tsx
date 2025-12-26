import React from 'react';
import { X, HelpCircle, Mail, MessageSquare, BookOpen, AlertCircle } from 'lucide-react';
import { Button } from '../Button';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const faqs = [
    {
      q: "What are the requirements for a passport photo?",
      a: "Generally, you need a clear, focused image with a neutral expression, eyes open, and no headgear (unless religious). The background should be plain (usually white or light blue)."
    },
    {
      q: "Is the AI background removal accurate?",
      a: "Yes, our AI is trained specifically on portrait data. For the best results, use a photo where there's a clear distinction between you and the background."
    },
    {
      q: "Which file format will I receive?",
      a: "Single photos are delivered in optimized JPG (~50KB) for online portals. Print sheets are high-resolution PNG for maximum print quality."
    },
    {
      q: "How many photos fit on an A4 sheet?",
      a: "This depends on the photo size. For standard 35x45mm photos, you can fit up to 32 images on a single A4 sheet."
    }
  ];

  const tips = [
    "Look directly at the camera",
    "Keep a neutral facial expression",
    "Avoid heavy shadows on your face",
    "Do not wear glasses if possible",
    "Ensure your shoulders are visible"
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <HelpCircle size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Help & Support</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* FAQ Section */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BookOpen size={20} className="text-blue-600" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <div key={i}>
                    <h4 className="font-semibold text-slate-800 mb-1 text-sm">{faq.q}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips & Contact */}
            <div className="space-y-10">
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <AlertCircle size={20} />
                  Photo Tips
                </h3>
                <ul className="space-y-2">
                  {tips.map((tip, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-blue-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6">Still need help?</h3>
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="mailto:gowrichellam1@gmail.com"
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    <Mail className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">Email Us</span>
                  </a>
                  <button className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-colors">
                    <MessageSquare className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">Live Chat</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <Button onClick={onClose} className="w-full">Close Help</Button>
        </div>
      </div>
    </div>
  );
};