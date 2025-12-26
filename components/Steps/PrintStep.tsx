
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../Button';
import { Dimensions } from '../../types';
import { generatePrintSheet, compressImage } from '../../services/imageUtils';
import { Download, ChevronLeft, FileDown, AlertCircle, CheckCircle2, Layers, Loader2, Check } from 'lucide-react';

interface PrintStepProps {
  imageSrc: string;
  dimensions: Dimensions;
  onReset: () => void;
  onBack: () => void;
}

type PaperFormat = 'A4' | '4x6' | 'Single';

interface BatchItem {
  format: PaperFormat;
  status: 'idle' | 'processing' | 'completed' | 'error';
  selected: boolean;
}

export const PrintStep: React.FC<PrintStepProps> = ({ imageSrc, dimensions, onReset, onBack }) => {
  const [paperSize, setPaperSize] = useState<PaperFormat>('Single');
  const [sheetPreview, setSheetPreview] = useState<string>('');
  const [fileSizeDisplay, setFileSizeDisplay] = useState<string>('Calculating...');
  const [downloadUrl, setDownloadUrl] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isBatching, setIsBatching] = useState(false);
  
  // Batch states
  const [batchItems, setBatchItems] = useState<BatchItem[]>([
    { format: 'Single', status: 'idle', selected: true },
    { format: 'A4', status: 'idle', selected: false },
    { format: '4x6', status: 'idle', selected: false },
  ]);

  const activeBlobUrls = useRef<string[]>([]);

  const addBlobUrl = (url: string) => {
    if (url.startsWith('blob:')) {
      activeBlobUrls.current.push(url);
    }
    return url;
  };

  const cleanupBlobUrls = () => {
    activeBlobUrls.current.forEach(url => {
      try {
        URL.revokeObjectURL(url);
      } catch (e) {
        console.warn("Failed to revoke blob URL", url, e);
      }
    });
    activeBlobUrls.current = [];
  };

  useEffect(() => {
    let mounted = true;

    const generate = async () => {
      setIsProcessing(true);
      try {
        const widthMM = dimensions.unit === 'in' ? dimensions.width * 25.4 : dimensions.width;
        const heightMM = dimensions.unit === 'in' ? dimensions.height * 25.4 : dimensions.height;

        const sheet = await generatePrintSheet(imageSrc, paperSize, widthMM, heightMM);
        
        if (!mounted) return;

        let finalUrl: string;
        let blobSize: number;

        if (paperSize === 'Single') {
           const { blob, url } = await compressImage(sheet, 50); 
           finalUrl = addBlobUrl(url);
           blobSize = blob.size;
        } else {
           const res = await fetch(sheet);
           const blob = await res.blob();
           finalUrl = addBlobUrl(sheet);
           blobSize = blob.size;
        }

        if (mounted) {
          setSheetPreview(finalUrl);
          setDownloadUrl(finalUrl);
          
          const sizeInMB = blobSize / 1024 / 1024;
          if (sizeInMB < 1) {
             setFileSizeDisplay(`${(blobSize / 1024).toFixed(1)} KB`);
          } else {
             setFileSizeDisplay(`${sizeInMB.toFixed(2)} MB`);
          }
        }

      } catch (e) {
        console.error("Print generation error:", e);
        if (mounted) setFileSizeDisplay('Error');
      } finally {
        if (mounted) setIsProcessing(false);
      }
    };

    generate();
    return () => { mounted = false; };
  }, [imageSrc, paperSize, dimensions]);

  useEffect(() => {
    return () => cleanupBlobUrls();
  }, []);

  const triggerDownload = (url: string, format: PaperFormat) => {
    const link = document.createElement('a');
    link.href = url;
    const ext = format === 'Single' ? 'jpg' : 'png';
    const timestamp = new Date().getTime();
    link.download = `facecraft-${format.toLowerCase()}-${timestamp}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    triggerDownload(downloadUrl, paperSize);
  };

  const toggleBatchSelection = (format: PaperFormat) => {
    setBatchItems(prev => prev.map(item => 
      item.format === format ? { ...item, selected: !item.selected } : item
    ));
  };

  const handleBatchDownload = async () => {
    setIsBatching(true);
    const widthMM = dimensions.unit === 'in' ? dimensions.width * 25.4 : dimensions.width;
    const heightMM = dimensions.unit === 'in' ? dimensions.height * 25.4 : dimensions.height;

    const itemsToProcess = batchItems.filter(i => i.selected);

    for (const item of itemsToProcess) {
      setBatchItems(prev => prev.map(i => i.format === item.format ? { ...i, status: 'processing' } : i));
      
      try {
        const sheet = await generatePrintSheet(imageSrc, item.format, widthMM, heightMM);
        let finalUrl: string;

        if (item.format === 'Single') {
          const { url } = await compressImage(sheet, 50);
          finalUrl = addBlobUrl(url);
        } else {
          finalUrl = addBlobUrl(sheet);
        }

        triggerDownload(finalUrl, item.format);
        setBatchItems(prev => prev.map(i => i.format === item.format ? { ...i, status: 'completed' } : i));
      } catch (e) {
        setBatchItems(prev => prev.map(i => i.format === item.format ? { ...i, status: 'error' } : i));
      }
      
      // Small delay between downloads to prevent browser blocking
      await new Promise(r => setTimeout(r, 500));
    }

    setIsBatching(false);
    // Reset statuses after a delay
    setTimeout(() => {
      setBatchItems(prev => prev.map(i => ({ ...i, status: 'idle' })));
    }, 3000);
  };

  const selectedCount = batchItems.filter(i => i.selected).length;

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
      
      <div className="w-full lg:w-1/3 space-y-6">
        {/* Preview Selector */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
           <h3 className="font-bold text-lg text-slate-800 mb-4">Preview Selection</h3>
           <div className="space-y-3">
             {(['Single', 'A4', '4x6'] as PaperFormat[]).map((f) => (
               <label 
                 key={f}
                 className={`block p-4 rounded-xl border cursor-pointer transition-all ${paperSize === f ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}
               >
                  <input type="radio" name="paper" className="hidden" checked={paperSize === f} onChange={() => setPaperSize(f)} />
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-slate-800">{f === 'Single' ? 'Single Image' : f === 'A4' ? 'A4 Print Sheet' : '4x6 Photo Lab'}</div>
                      <div className="text-xs text-slate-500">{f === 'Single' ? 'For Online Upload' : f === 'A4' ? '32 images per sheet' : 'Standard lab size'}</div>
                    </div>
                    <div className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded font-bold ${f === 'Single' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                      {f === 'Single' ? '50KB JPG' : 'HQ PNG'}
                    </div>
                  </div>
               </label>
             ))}
           </div>
        </div>

        {/* Batch Action Card */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-6 -mt-6 opacity-10">
            <Layers size={120} />
          </div>
          
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Layers size={20} className="text-blue-400" />
            Batch Download
          </h3>
          
          <div className="space-y-3 mb-6 relative z-10">
            {batchItems.map((item) => (
              <div 
                key={item.format} 
                onClick={() => !isBatching && toggleBatchSelection(item.format)}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  item.selected ? 'bg-white/10 border-white/20' : 'bg-white/5 border-transparent opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${item.selected ? 'bg-blue-500 border-blue-500' : 'border-white/30'}`}>
                    {item.selected && <Check size={14} />}
                  </div>
                  <span className="text-sm font-medium">{item.format === 'Single' ? 'Online JPG' : `${item.format} Print`}</span>
                </div>
                
                {item.status === 'processing' && <Loader2 size={16} className="animate-spin text-blue-400" />}
                {item.status === 'completed' && <CheckCircle2 size={16} className="text-green-400" />}
                {item.status === 'error' && <AlertCircle size={16} className="text-red-400" />}
                {item.status === 'idle' && <span className="text-[10px] opacity-40">Ready</span>}
              </div>
            ))}
          </div>

          <Button 
            className="w-full bg-white text-slate-900 hover:bg-blue-50 border-none shadow-none"
            onClick={handleBatchDownload}
            isLoading={isBatching}
            disabled={selectedCount === 0 || isBatching}
          >
            <Download size={18} />
            Download {selectedCount} Selected
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
           <Button variant="secondary" onClick={onBack} disabled={isBatching}>
             <ChevronLeft size={18} /> Back
           </Button>
           <Button className="flex-1" onClick={handleDownload} disabled={!downloadUrl || isProcessing || isBatching}>
             <Download size={18} /> Download Preview
           </Button>
        </div>
        
        <Button variant="outline" onClick={onReset} className="w-full" disabled={isBatching}>
           Start Over
        </Button>
      </div>

      <div className="w-full lg:w-2/3 bg-slate-200/50 rounded-3xl p-8 flex flex-col items-center justify-center overflow-auto min-h-[500px] border-2 border-dashed border-slate-300">
         {sheetPreview ? (
           <div className="flex flex-col items-center gap-6 animate-in zoom-in duration-300">
             <div className="shadow-2xl bg-white max-w-full overflow-hidden border border-slate-300 rounded-sm">
               <img src={sheetPreview} alt="Preview" className="max-w-full max-h-[70vh] object-contain" />
             </div>
             
             <div className="flex gap-8 items-center bg-white/80 backdrop-blur px-6 py-3 rounded-full border border-slate-200 shadow-sm text-sm">
               <div className="flex flex-col">
                 <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Size</span>
                 <span className="font-bold text-slate-800">{isProcessing ? '...' : fileSizeDisplay}</span>
               </div>
               <div className="w-px h-6 bg-slate-200"></div>
               <div className="flex flex-col">
                 <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Quality</span>
                 <span className="font-bold text-slate-800">{paperSize === 'Single' ? 'Optimized' : 'High-Res'}</span>
               </div>
               <div className="w-px h-6 bg-slate-200"></div>
               <div className="flex flex-col">
                 <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Format</span>
                 <span className="font-bold text-slate-800">{paperSize === 'Single' ? 'JPG' : 'PNG'}</span>
               </div>
             </div>
           </div>
         ) : (
           <div className="flex flex-col items-center gap-4 text-slate-400">
             <div className="relative">
                <Loader2 size={40} className="animate-spin text-blue-600" />
                <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 animate-pulse"></div>
             </div>
             <p className="font-semibold text-slate-500">Crafting your print sheet...</p>
           </div>
         )}
      </div>
    </div>
  );
};
