import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { UploadStep } from './components/Steps/UploadStep';
import { CropStep } from './components/Steps/CropStep';
import { EditStep } from './components/Steps/EditStep';
import { PrintStep } from './components/Steps/PrintStep';
import { HowItWorksModal } from './components/Modals/HowItWorksModal';
import { PricingModal } from './components/Modals/PricingModal';
import { HelpModal } from './components/Modals/HelpModal';
import { PrivacyPolicyModal } from './components/Modals/PrivacyPolicyModal';
import { TermsOfServiceModal } from './components/Modals/TermsOfServiceModal';
import { CookiePolicyModal } from './components/Modals/CookiePolicyModal';
import { ChatBot } from './components/Chat/ChatBot';
import { AppStep, Dimensions } from './types';
import { PASSPORT_SIZES } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [originalImage, setOriginalImage] = useState<string>('');
  const [croppedImage, setCroppedImage] = useState<string>('');
  const [finalImage, setFinalImage] = useState<string>('');
  const [selectedDimensions, setSelectedDimensions] = useState<Dimensions>(PASSPORT_SIZES[1]);
  
  // Modal States
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isCookiesOpen, setIsCookiesOpen] = useState(false);

  // New state to help trigger the upload dialog if "Get Started" is clicked on home
  const [uploadTrigger, setUploadTrigger] = useState(0);

  const handleImageSelect = (dataUrl: string) => {
    setOriginalImage(dataUrl);
    setStep(AppStep.CROP);
  };

  const handleCropComplete = (image: string, dims: Dimensions) => {
    setCroppedImage(image);
    setSelectedDimensions(dims);
    setStep(AppStep.EDIT);
  };

  const handleEditComplete = (image: string) => {
    setFinalImage(image);
    setStep(AppStep.PRINT);
  };

  const handleReset = () => {
    setStep(AppStep.UPLOAD);
    setOriginalImage('');
    setCroppedImage('');
    setFinalImage('');
  };

  const handleGetStarted = () => {
    if (step !== AppStep.UPLOAD) {
      handleReset();
    } else {
      setUploadTrigger(prev => prev + 1);
    }
  };

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header 
        onLogoClick={refreshPage}
        onGetStarted={handleGetStarted}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)} 
        onOpenPricing={() => setIsPricingOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
      />
      
      <main className="container mx-auto px-4 py-8 flex-1">
        
        {/* Progress Stepper */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-0"></div>
            {[
              { id: AppStep.UPLOAD, label: 'Upload' },
              { id: AppStep.CROP, label: 'Size & Crop' },
              { id: AppStep.EDIT, label: 'AI Edit' },
              { id: AppStep.PRINT, label: 'Download' }
            ].map((s) => (
              <div key={s.id} className="relative z-10 flex flex-col items-center gap-2 bg-slate-50 px-2">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                    step >= s.id ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'
                  }`}
                >
                  {s.id + 1}
                </div>
                <span className={`text-xs font-medium ${step >= s.id ? 'text-blue-900' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="fade-in pb-12">
          {step === AppStep.UPLOAD && (
            <div className="text-center">
              <h1 className="text-5xl text-slate-900 mb-4 font-cooper">
                Facecraft <span className="text-blue-600">AI</span>
              </h1>
              <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
                Professional passport, visa, and ID photos in seconds. Remove backgrounds, change outfits, and get print-ready sheets automatically.
              </p>
              <UploadStep onImageSelect={handleImageSelect} triggerPulse={uploadTrigger} />
            </div>
          )}

          {step === AppStep.CROP && (
            <CropStep 
              imageSrc={originalImage} 
              onCropComplete={handleCropComplete}
              onCancel={handleReset}
            />
          )}

          {step === AppStep.EDIT && (
            <EditStep 
              imageSrc={croppedImage}
              onComplete={handleEditComplete}
              onBack={() => setStep(AppStep.CROP)}
            />
          )}

          {step === AppStep.PRINT && (
            <PrintStep 
              imageSrc={finalImage}
              dimensions={selectedDimensions}
              onReset={handleReset}
              onBack={() => setStep(AppStep.EDIT)}
            />
          )}
        </div>
      </main>

      <Footer 
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        onOpenCookies={() => setIsCookiesOpen(true)}
      />

      {/* Modals */}
      <HowItWorksModal 
        isOpen={isHowItWorksOpen} 
        onClose={() => setIsHowItWorksOpen(false)} 
      />
      <PricingModal 
        isOpen={isPricingOpen} 
        onClose={() => setIsPricingOpen(false)} 
      />
      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
      />
      <PrivacyPolicyModal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)} 
      />
      <TermsOfServiceModal 
        isOpen={isTermsOpen} 
        onClose={() => setIsTermsOpen(false)} 
      />
      <CookiePolicyModal 
        isOpen={isCookiesOpen} 
        onClose={() => setIsCookiesOpen(false)} 
      />
      
      {/* AI Chat Support Bot */}
      <ChatBot />
    </div>
  );
};

export default App;