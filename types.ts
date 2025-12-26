export enum AppStep {
  UPLOAD = 0,
  CROP = 1,
  EDIT = 2,
  PRINT = 3
}

export interface Dimensions {
  width: number;
  height: number;
  unit: 'mm' | 'in';
  label: string;
}

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageAdjustments {
  brightness: number; // 0-200, default 100
  contrast: number;   // 0-200, default 100
  saturation: number; // 0-200, default 100
}

export interface PrintConfig {
  paperSize: 'A4' | '4x6' | 'Single';
  dpi: number;
  gap: number; // mm
}

export enum ProcessingStatus {
  IDLE = 'idle',
  PROCESSING = 'processing',
  SUCCESS = 'success',
  ERROR = 'error'
}
