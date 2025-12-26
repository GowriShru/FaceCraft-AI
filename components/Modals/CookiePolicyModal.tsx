import React from 'react';
import { X, Cookie, Info, Settings2 } from 'lucide-react';
import { Button } from '../Button';

interface CookiePolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CookiePolicyModal: React.FC<CookiePolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Cookie size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Cookie Policy</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Info size={18} className="text-blue-600" />
              What are cookies?
            </h3>
            <p>
              Cookies are small text files stored in your browser. Facecraft AI uses cookies and browser local storage 
              to provide a better user experience and maintain your session during the photo editing process.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Settings2 size={18} className="text-blue-600" />
              How we use them
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Essential Storage</p>
                <p>We use browser session storage to keep track of your current step (Upload, Crop, Edit) so you don't lose progress if you refresh by accident.</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">Preferences</p>
                <p>Cookies may store your selected country size or preferred paper format for future visits.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Managing Cookies</h3>
            <p>
              You can choose to disable cookies in your browser settings. However, please note that doing so may 
              prevent certain features of Facecraft AI from functioning correctly.
            </p>
          </section>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <Button onClick={onClose} className="w-full">Got it</Button>
        </div>
      </div>
    </div>
  );
};