import { CropArea, ImageAdjustments } from '../types';

export const readFileAsDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
};

// Apply CSS-like filters via Canvas
export const applyFilters = async (
  imageSrc: string, 
  adjustments: ImageAdjustments
): Promise<string> => {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) throw new Error('Could not get canvas context');

  // Filter syntax: brightness(100%) contrast(100%) saturate(100%)
  ctx.filter = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%)`;
  ctx.drawImage(img, 0, 0);
  
  return canvas.toDataURL('image/png');
};

export const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: CropArea
): Promise<string> => {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error('Could not get canvas context');

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return canvas.toDataURL('image/png');
};

export const generatePrintSheet = async (
  photoSrc: string,
  paperSize: 'A4' | '4x6' | 'Single',
  photoWidthMM: number,
  photoHeightMM: number,
  gapMM: number = 5 // Increased default gap for better cutting space
): Promise<string> => {
  // If Single, return the source image directly
  if (paperSize === 'Single') return photoSrc;

  // High Resolution Setting: 400 DPI
  const DPI = 400; 
  const mmToPx = (mm: number) => Math.floor((mm / 25.4) * DPI);

  // Paper Dimensions
  let paperW, paperH;
  if (paperSize === 'A4') {
    paperW = mmToPx(210);
    paperH = mmToPx(297);
  } else {
    // 4x6 inches
    paperW = mmToPx(101.6);
    paperH = mmToPx(152.4);
  }

  const pW = mmToPx(photoWidthMM);
  const pH = mmToPx(photoHeightMM);
  const gap = mmToPx(gapMM);

  const canvas = document.createElement('canvas');
  canvas.width = paperW;
  canvas.height = paperH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // White background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, paperW, paperH);

  const img = await loadImage(photoSrc);

  // Calculate how many photos fit
  const cols = Math.floor((paperW - gap) / (pW + gap));
  const rows = Math.floor((paperH - gap) / (pH + gap));
  
  // Centering logic
  const totalGridW = cols * pW + (cols - 1) * gap;
  const totalGridH = rows * pH + (rows - 1) * gap;
  const startX = (paperW - totalGridW) / 2;
  const startY = (paperH - totalGridH) / 2;

  // Enable high quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const currentX = startX + c * (pW + gap);
      const currentY = startY + r * (pH + gap);
      
      ctx.drawImage(img, currentX, currentY, pW, pH);
      
      // Cut guides (very faint grey)
      ctx.strokeStyle = '#f1f5f9'; 
      ctx.lineWidth = 1; 
      ctx.strokeRect(currentX, currentY, pW, pH);
    }
  }

  // Return as Blob URL (PNG format for lossless 400DPI quality)
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(URL.createObjectURL(blob));
      } else {
        reject(new Error('Canvas to Blob failed'));
      }
    }, 'image/png'); 
  });
};

// Compress Image Logic (Targeting 50KB for online portals)
export const compressImage = async (dataUrl: string, targetSizeKB: number = 50): Promise<{ blob: Blob, url: string }> => {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  ctx?.drawImage(img, 0, 0);

  let quality = 0.95;
  let blob: Blob | null = null;
  
  // Iterative compression
  for (let i = 0; i < 20; i++) {
     blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
     if (blob && blob.size <= targetSizeKB * 1024) break;
     if (quality <= 0.1) break;
     quality -= 0.05;
  }
  
  if (!blob) throw new Error('Failed to compress');
  const url = URL.createObjectURL(blob);
  
  return { blob, url };
};