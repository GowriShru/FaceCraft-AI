import React from 'react';
import { X, Check, Zap, Shield, Crown } from 'lucide-react';
import { Button } from '../Button';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const plans = [
    {
      name: "Free",
      icon: <Zap className="text-slate-400" size={20} />,
      price: "$0",
      description: "For basic single photo needs",
      features: ["Standard 2x2\" & 35x45mm", "Basic manual cropping", "Standard resolution", "Single photo download"],
      buttonText: "Current Plan",
      featured: false
    },
    {
      name: "Pro",
      icon: <Crown className="text-blue-600" size={20} />,
      price: "$4.99",
      description: "Best for travel & visa apps",
      features: ["All International Sizes", "AI Background Removal", "AI Outfit Swapping", "High-Res A4/4x6 Sheets", "Priority AI Processing"],
      buttonText: "Upgrade to Pro",
      featured: true
    },
    {
      name: "Business",
      icon: <Shield className="text-slate-600" size={20} />,
      price: "$19.99",
      description: "For agencies & photo labs",
      features: ["Bulk Processing", "API Access", "Custom Branding", "White-label Sheets", "24/7 Support"],
      buttonText: "Contact Sales",
      featured: false
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
            <p className="text-slate-500 text-sm">Choose the plan that fits your needs.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-8 rounded-2xl border transition-all duration-300 flex flex-col ${
                plan.featured 
                ? 'border-blue-500 shadow-xl shadow-blue-100 ring-2 ring-blue-500 ring-opacity-20' 
                : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="flex items-center gap-2 mb-4">
                <div className={`p-2 rounded-lg ${plan.featured ? 'bg-blue-50' : 'bg-slate-50'}`}>
                  {plan.icon}
                </div>
                <h3 className="font-bold text-slate-900">{plan.name}</h3>
              </div>

              <div className="mb-4">
                <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                {plan.price !== "$0" && <span className="text-slate-500 text-sm"> /mo</span>}
              </div>
              
              <p className="text-sm text-slate-500 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.featured ? 'primary' : 'secondary'} 
                className="w-full"
                onClick={onClose}
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">Prices are in USD. Secure payment via Stripe.</p>
        </div>
      </div>
    </div>
  );
};