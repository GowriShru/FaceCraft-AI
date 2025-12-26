// Add React to the imports to fix "Cannot find namespace 'React'" error when using React.FC.
import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '../Button';
import { ImageAdjustments, ProcessingStatus } from '../../types';
import { BACKGROUND_COLORS, OUTFIT_PROMPTS } from '../../constants';
import { applyFilters } from '../../services/imageUtils';
import { editImageWithGemini } from '../../services/geminiService';
import { Sliders, Sparkles, Wand2, RefreshCw, ChevronLeft, CheckCircle, Search, AlertCircle, Info } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis } from 'recharts';

interface EditStepProps {
  imageSrc: string;
  onComplete: (finalImage: string) => void;
  onBack: () => void;
}

export const EditStep: React.FC<EditStepProps> = ({ imageSrc, onComplete, onBack }) => {
  const [currentImage, setCurrentImage] = useState(imageSrc);
  const [history, setHistory] = useState<string[]>([imageSrc]);
  const [adjustments, setAdjustments] = useState<ImageAdjustments>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
  });
  const [aiStatus, setAiStatus] = useState<ProcessingStatus>(ProcessingStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'adjust' | 'background' | 'outfit'>('adjust');
  const [outfitCategory, setOutfitCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Categories for outfits
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(OUTFIT_PROMPTS.map(o => o.category))];
    return cats;
  }, []);

  const filteredOutfits = useMemo(() => {
    let list = OUTFIT_PROMPTS;
    if (outfitCategory !== 'All') {
      list = list.filter(o => o.category === outfitCategory);
    }
    if (searchQuery) {
      list = list.filter(o => o.label.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return list;
  }, [outfitCategory, searchQuery]);

  // Preview adjustments
  useEffect(() => {
    let mounted = true;
    const updatePreview = async () => {
      const base = history[history.length - 1];
      const res = await applyFilters(base, adjustments);
      if (mounted) setCurrentImage(res);
    };
    updatePreview();
    return () => { mounted = false; };
  }, [adjustments, history]);

  const handleAiEdit = async (prompt: string) => {
    setAiStatus(ProcessingStatus.PROCESSING);
    setErrorMessage(null);
    try {
      const base = history[history.length - 1];
      const result = await editImageWithGemini(base, prompt);
      
      const newHistory = [...history, result];
      setHistory(newHistory);
      setAiStatus(ProcessingStatus.SUCCESS);
      
      setAdjustments({ brightness: 100, contrast: 100, saturation: 100 });
      
    } catch (err: any) {
      console.error(err);
      setAiStatus(ProcessingStatus.ERROR);
      setErrorMessage(err.message || "An unexpected error occurred during AI processing.");
    }
  };

  const handleUndo = () => {
    if (history.length > 1) {
      setHistory(prev => prev.slice(0, -1));
      setErrorMessage(null);
    }
  };

  const histogramData = [
    { name: 'Dark', val: 30 }, { name: 'Mid', val: 80 }, { name: 'Light', val: 45 }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl mx-auto">
      {/* Sidebar Controls */}
      <div className="w-full lg:w-1/3 order-2 lg:order-1 space-y-6">
        
        {/* Tab Nav */}
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button 
             onClick={() => setActiveTab('adjust')}
             className={`flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors ${activeTab === 'adjust' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Sliders size={16} /> Adjust
          </button>
          <button 
             onClick={() => setActiveTab('background')}
             className={`flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors ${activeTab === 'background' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Wand2 size={16} /> BG
          </button>
          <button 
             onClick={() => setActiveTab('outfit')}
             className={`flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors ${activeTab === 'outfit' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Sparkles size={16} /> Outfit
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[450px]">
          {activeTab === 'adjust' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-2 duration-300">
               <div>
                 <div className="flex justify-between mb-2">
                   <label className="text-sm font-medium text-slate-700">Brightness</label>
                   <span className="text-xs text-slate-400 font-mono">{adjustments.brightness}%</span>
                 </div>
                 <input type="range" min="50" max="150" value={adjustments.brightness} 
                   onChange={(e) => setAdjustments(p => ({...p, brightness: Number(e.target.value)}))}
                   className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
               </div>
               <div>
                 <div className="flex justify-between mb-2">
                   <label className="text-sm font-medium text-slate-700">Contrast</label>
                   <span className="text-xs text-slate-400 font-mono">{adjustments.contrast}%</span>
                 </div>
                 <input type="range" min="50" max="150" value={adjustments.contrast} 
                   onChange={(e) => setAdjustments(p => ({...p, contrast: Number(e.target.value)}))}
                   className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
               </div>
               <div>
                 <div className="flex justify-between mb-2">
                   <label className="text-sm font-medium text-slate-700">Saturation</label>
                   <span className="text-xs text-slate-400 font-mono">{adjustments.saturation}%</span>
                 </div>
                 <input type="range" min="0" max="200" value={adjustments.saturation} 
                   onChange={(e) => setAdjustments(p => ({...p, saturation: Number(e.target.value)}))}
                   className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
               </div>
               
               <div className="pt-6 border-t border-slate-100">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-4">Live Histogram</p>
                  <div className="h-24 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={histogramData}>
                        <Bar dataKey="val" fill="#3b82f6" radius={[4, 4, 0, 0]} fillOpacity={0.6} />
                        <XAxis dataKey="name" hide />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'background' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Wand2 size={16} className="text-blue-600" />
                <h4 className="font-bold text-slate-800">Background Removal</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">Select a color. AI will extract the subject and clean the background for official compliance.</p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                {BACKGROUND_COLORS.map(bg => (
                  <button 
                    key={bg.id}
                    onClick={() => handleAiEdit(`Change the background to ${bg.prompt}. Maintain high realism and clean edges around the person.`)}
                    disabled={aiStatus === ProcessingStatus.PROCESSING}
                    className="group relative flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all text-center"
                  >
                    <div className="w-10 h-10 rounded-full border-2 border-white shadow-md group-hover:scale-110 transition-transform" style={{backgroundColor: bg.hex}}></div>
                    <span className="text-xs font-bold text-slate-600">{bg.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'outfit' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={16} className="text-blue-600" />
                <h4 className="font-bold text-slate-800">Global Outfit Styles</h4>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setOutfitCategory(cat)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                      outfitCategory === cat 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search styles..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-lg pl-9 pr-3 py-2 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin">
                {filteredOutfits.map(outfit => (
                  <button 
                    key={outfit.id}
                    onClick={() => handleAiEdit(`Change the attire of the person in the photo to: ${outfit.prompt}. Use your professional editing capability to blend the new clothing perfectly with the person's existing head and neck.`)}
                    disabled={aiStatus === ProcessingStatus.PROCESSING}
                    className="group flex items-center justify-between p-3 text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-transparent hover:border-blue-100 transition-all text-left"
                  >
                    <div className="flex flex-col">
                      <span>{outfit.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{outfit.category}</span>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Sparkles size={12} className="text-blue-500" />
                    </div>
                  </button>
                ))}
                {filteredOutfits.length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-sm italic">No styles found for "{searchQuery}"</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
           <Button variant="secondary" onClick={onBack} disabled={aiStatus === ProcessingStatus.PROCESSING}>
             <ChevronLeft size={18} /> Back
           </Button>
           <div className="flex-1 flex gap-2">
              {history.length > 1 && (
                <Button variant="secondary" onClick={handleUndo} title="Undo AI Change" disabled={aiStatus === ProcessingStatus.PROCESSING}>
                  <RefreshCw size={18} className={aiStatus === ProcessingStatus.PROCESSING ? 'animate-spin' : ''} />
                </Button>
              )}
              <Button 
                onClick={() => onComplete(currentImage)} 
                className="flex-1"
                disabled={aiStatus === ProcessingStatus.PROCESSING}
              >
                <CheckCircle size={18} /> Next
              </Button>
           </div>
        </div>

        {errorMessage && (
           <div className="flex items-start gap-3 text-red-600 text-xs bg-red-50 p-4 rounded-xl border border-red-100 animate-in shake duration-300">
             <AlertCircle size={16} className="shrink-0 mt-0.5" />
             <div className="flex flex-col gap-1">
                <span className="font-bold">AI Processing Error</span>
                <span className="leading-relaxed opacity-90">{errorMessage}</span>
                <div className="mt-2 text-[10px] bg-white/50 p-2 rounded border border-red-200 text-red-800">
                  <span className="font-bold">Tip:</span> Ensure the face is clearly visible and centered. Try a "Dark Suit" or "White Shirt" style first.
                </div>
             </div>
           </div>
        )}
      </div>

      {/* Main Preview */}
      <div className="w-full lg:w-2/3 bg-slate-900/5 rounded-3xl flex items-center justify-center p-8 relative order-1 lg:order-2 border-2 border-dashed border-slate-200 min-h-[500px]">
        <div className="relative group">
          <div className="absolute inset-0 bg-blue-600 blur-3xl opacity-5 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative bg-white p-4 shadow-2xl rounded-sm transform transition-all duration-500 hover:scale-[1.01]">
            <img src={currentImage} alt="Edited Passport" className="max-h-[60vh] object-contain border border-slate-100" />
          </div>
        </div>
        
        {aiStatus === ProcessingStatus.PROCESSING && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-md flex flex-col items-center justify-center rounded-3xl z-20 animate-in fade-in duration-300 text-center px-12">
             <div className="relative mb-6">
                <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles size={24} className="text-blue-600 animate-pulse" />
                </div>
             </div>
             <p className="text-blue-900 font-bold text-lg">AI Craftsmanship in Progress...</p>
             <p className="text-slate-500 text-sm mt-1 font-medium max-w-sm">We are meticulously swapping the attire while preserving your facial identity.</p>
             
             {/* Progress indicator simulation */}
             <div className="mt-8 w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 animate-progress origin-left"></div>
             </div>
             <div className="mt-4 flex items-center gap-2 text-blue-600/60 font-semibold text-[10px] uppercase tracking-tighter">
                <Info size={12} /> This usually takes 5-10 seconds
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Add locally scoped styles for progress animation
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes progress {
      0% { transform: scaleX(0); }
      50% { transform: scaleX(0.7); }
      100% { transform: scaleX(1); }
    }
    .animate-progress {
      animation: progress 8s ease-in-out infinite;
    }
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }
    .shake { animation: shake 0.4s ease-in-out; }
  `;
  document.head.appendChild(style);
}