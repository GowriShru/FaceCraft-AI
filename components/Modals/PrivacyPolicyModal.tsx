import React from 'react';
import { X, ShieldCheck, Lock, EyeOff, Server } from 'lucide-react';
import { Button } from '../Button';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 text-green-600 rounded-xl">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Privacy Policy</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Lock size={18} className="text-blue-600" />
              Your Image Privacy
            </h3>
            <p>
              Facecraft AI processes your images locally in your browser and temporarily via Google's Gemini API for AI enhancements. 
              We <strong>do not store</strong> your original or edited photos on our servers after your session ends. 
              Once you close the browser tab, the temporary image data is purged.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <EyeOff size={18} className="text-blue-600" />
              Data Collection
            </h3>
            <p>
              We do not require account creation to use our basic services. We do not collect personally identifiable information (PII) 
              other than what you voluntarily provide through our support email or chat assistant.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Server size={18} className="text-blue-600" />
              Third-Party Services
            </h3>
            <p>
              We use <strong>Google Gemini API</strong> to power our AI background removal and outfit swapping features. 
              By using these features, your image data is sent to Google for processing. Please refer to Google's Generative AI Privacy Notice 
              for more details on how they handle data.
            </p>
          </section>

          <section className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="font-semibold text-slate-800 mb-1">Contact for Data Requests</p>
            <p>For any privacy-related inquiries, please contact us at <strong>gowrichellam1@gmail.com</strong>.</p>
          </section>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <Button onClick={onClose} className="w-full">Accept & Close</Button>
        </div>
      </div>
    </div>
  );
};