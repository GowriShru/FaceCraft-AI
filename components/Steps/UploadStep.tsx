import React, { useRef, useEffect, useState } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { Button } from '../Button';
import { readFileAsDataURL } from '../../services/imageUtils';

interface UploadStepProps {
  onImageSelect: (dataUrl: string) => void;
  triggerPulse?: number;
}

export const UploadStep: React.FC<UploadStepProps> = ({ onImageSelect, triggerPulse = 0 }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (triggerPulse > 0) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 1000);
      
      // Also automatically open the file picker if the user clicks "Get Started"
      inputRef.current?.click();
      
      return () => clearTimeout(timer);
    }
  }, [triggerPulse]);

  const handleFile = async (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const dataUrl = await readFileAsDataURL(file);
      onImageSelect(dataUrl);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer bg-white shadow-sm hover:border-blue-500 hover:bg-blue-50/50 ${
          pulse ? 'border-blue-600 scale-[1.02] bg-blue-50 shadow-blue-100 shadow-xl' : 'border-slate-300'
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors ${pulse ? 'bg-blue-600 text-white animate-bounce' : 'bg-blue-100 text-blue-600'}`}>
          <Upload size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Upload your Photo</h3>
        <p className="text-slate-500 mb-8">Drag & drop an image here, or click to select from files.</p>
        
        <input 
          type="file" 
          ref={inputRef}
          className="hidden" 
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        
        <Button onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }} className={`mx-auto transition-transform ${pulse ? 'scale-110' : ''}`}>
          Select Image
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Standard Sizes", desc: "Supports US, UK, EU, India & more" },
          { title: "AI Removal", desc: "Remove backgrounds automatically" },
          { title: "Print Ready", desc: "Generate A4 sheets instantly" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mb-2">
                <ImageIcon size={20} />
             </div>
             <h4 className="font-semibold text-slate-800">{item.title}</h4>
             <p className="text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};