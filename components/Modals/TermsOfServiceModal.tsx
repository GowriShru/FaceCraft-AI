import React from 'react';
import { X, Scale, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '../Button';

interface TermsOfServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfServiceModal: React.FC<TermsOfServiceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Scale size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Terms of Service</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6 text-slate-600 text-sm leading-relaxed">
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <FileText size={18} className="text-blue-600" />
              1. Acceptable Use
            </h3>
            <p>
              By using Facecraft AI, you agree to use the service only for lawful purposes. You are prohibited from using this tool 
               to create fraudulent identification documents, impersonate others, or generate harmful or explicit content.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-500" />
              2. Disclaimer of Compliance
            </h3>
            <p>
              While we provide tools to help you meet international passport and visa photo standards, <strong>Facecraft AI does not guarantee 
              that your generated photos will be accepted</strong> by any government agency or organization. 
              The final responsibility for ensuring photo compliance lies with the user.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-blue-600" />
              3. AI-Generated Content
            </h3>
            <p>
              Our background removal and outfit swap features utilize generative AI. Occasional artifacts or inaccuracies may occur. 
              We recommend reviewing your final download carefully before submission or printing.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-2">4. Limitation of Liability</h3>
            <p>
              Gowrichellam and Facecraft AI shall not be liable for any direct, indirect, or incidental damages resulting from the use or inability to use 
              our services, including rejection of submitted photos.
            </p>
          </section>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white">
          <Button onClick={onClose} className="w-full">I Agree</Button>
        </div>
      </div>
    </div>
  );
};