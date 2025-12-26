import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../Button';
import { Dimensions } from '../../types';
import { PASSPORT_SIZES } from '../../constants';
import { getCroppedImg, loadImage } from '../../services/imageUtils';
import { Check, X, RotateCw } from 'lucide-react';

interface CropStepProps {
  imageSrc: string;
  onCropComplete: (croppedImage: string, dimensions: Dimensions) => void;
  onCancel: () => void;
}

export const CropStep: React.FC<CropStepProps> = ({ imageSrc, onCropComplete, onCancel }) => {
  const [selectedSize, setSelectedSize] = useState<Dimensions>(PASSPORT_SIZES[1]); // Default UK/EU
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);
  
  // Crop state (normalized 0-1)
  const [crop, setCrop] = useState({ x: 0.1, y: 0.1, width: 0.8 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const cropStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    loadImage(imageSrc).then(setImgElement);
  }, [imageSrc]);

  // Handle aspect ratio
  const getAspectRatio = () => {
    // Width / Height
    if (selectedSize.unit === 'mm' || selectedSize.unit === 'cm') {
       return selectedSize.width / selectedSize.height;
    }
    // inches
    return selectedSize.width / selectedSize.height;
  };

  const handleConfirm = async () => {
    if (!imgElement || !containerRef.current) return;
    
    // Convert normalized crop to pixel crop
    const aspectRatio = getAspectRatio();
    const pixelCrop = {
      x: crop.x * imgElement.naturalWidth,
      y: crop.y * imgElement.naturalHeight,
      width: crop.width * imgElement.naturalWidth,
      height: (crop.width / aspectRatio) * imgElement.naturalWidth
    };
    
    // Safety check if height exceeds image
    if (pixelCrop.y + pixelCrop.height > imgElement.naturalHeight) {
       pixelCrop.height = imgElement.naturalHeight - pixelCrop.y;
       pixelCrop.width = pixelCrop.height * aspectRatio;
    }

    try {
      const croppedDataUrl = await getCroppedImg(imageSrc, pixelCrop);
      onCropComplete(croppedDataUrl, selectedSize);
    } catch (e) {
      console.error(e);
      alert('Failed to crop image');
    }
  };

  // Simple Mouse interactions for moving the box (simplified for this demo)
  // In a real app, use a library or handle resize handles. 
  // Here we just allow moving the center box.
  
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    cropStart.current = { x: crop.x, y: crop.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !containerRef.current || !imgElement) return;

    const rect = containerRef.current.getBoundingClientRect();
    const deltaX = (e.clientX - dragStart.current.x) / rect.width;
    const deltaY = (e.clientY - dragStart.current.y) / rect.height;

    let newX = cropStart.current.x + deltaX;
    let newY = cropStart.current.y + deltaY;

    // Bounds check
    newX = Math.max(0, Math.min(newX, 1 - crop.width));
    const aspectRatio = getAspectRatio();
    // visual height / visual width = 1 / aspect
    // normalized height = crop.width * (imgW/imgH) / aspect ?? 
    // It's complicated to do normalized height relative to aspect ratio without knowing image aspect.
    // Let's rely on simple pixel math relative to displayed image.
    
    const imageAspect = imgElement.naturalWidth / imgElement.naturalHeight;
    const cropHeightNormalized = (crop.width * imageAspect) / aspectRatio;

    newY = Math.max(0, Math.min(newY, 1 - cropHeightNormalized));

    setCrop(prev => ({ ...prev, x: newX, y: newY }));
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Zoom slider handler
  const handleZoom = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCrop(prev => ({ ...prev, width: val }));
  };

  const aspectRatio = getAspectRatio();
  const boxStyle = imgElement ? {
      left: `${crop.x * 100}%`,
      top: `${crop.y * 100}%`,
      width: `${crop.width * 100}%`,
      height: `${(crop.width * (imgElement.naturalWidth / imgElement.naturalHeight) / aspectRatio) * 100}%`,
  } : {};

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mx-auto">
      {/* Control Panel */}
      <div className="w-full lg:w-1/3 space-y-6 order-2 lg:order-1">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-4">Select Size</h3>
          <div className="space-y-2">
            {PASSPORT_SIZES.map((size, idx) => (
              <label 
                key={idx} 
                className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedSize.label === size.label 
                  ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                  : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input 
                  type="radio" 
                  name="size" 
                  className="hidden"
                  checked={selectedSize.label === size.label}
                  onChange={() => setSelectedSize(size)}
                />
                <div className="flex-1">
                  <div className="font-medium text-slate-800">{size.label}</div>
                  <div className="text-xs text-slate-500">{size.width} x {size.height} {size.unit}</div>
                </div>
                {selectedSize.label === size.label && <Check size={16} className="text-blue-600" />}
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-2">Zoom / Scale</label>
          <input 
             type="range" 
             min="0.2" 
             max="1.0" 
             step="0.01" 
             value={crop.width}
             onChange={handleZoom}
             className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        <div className="flex gap-4">
           <Button variant="secondary" onClick={onCancel} className="flex-1">
             <X size={18} /> Cancel
           </Button>
           <Button onClick={handleConfirm} className="flex-1">
             <Check size={18} /> Crop & Next
           </Button>
        </div>
      </div>

      {/* Image Preview */}
      <div className="w-full lg:w-2/3 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center relative min-h-[500px] order-1 lg:order-2">
        {imageSrc && (
          <div 
             ref={containerRef}
             className="relative max-w-full max-h-[70vh] select-none"
             onMouseMove={handleMouseMove}
             onMouseUp={handleMouseUp}
             onMouseLeave={handleMouseUp}
          >
            <img 
               src={imageSrc} 
               alt="Crop target" 
               className="max-w-full max-h-[70vh] block pointer-events-none opacity-50" 
            />
            {/* Overlay Box */}
            <div 
               className="absolute border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] cursor-move hover:border-blue-400 transition-colors"
               style={boxStyle}
               onMouseDown={handleMouseDown}
            >
               {/* Grid lines */}
               <div className="absolute top-1/3 w-full h-px bg-white/30 pointer-events-none"></div>
               <div className="absolute top-2/3 w-full h-px bg-white/30 pointer-events-none"></div>
               <div className="absolute left-1/3 h-full w-px bg-white/30 pointer-events-none"></div>
               <div className="absolute left-2/3 h-full w-px bg-white/30 pointer-events-none"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};