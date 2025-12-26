export interface AspectRatio {
  ratio: string; // e.g., "1:1", "2:3"
  width: number;
  height: number;
}

export type ResolutionMode = 'pro' | 'flash' | 'seedream' | 'kontext';

export interface ProcessedImage {
  file: File;
  originalWidth: number;
  originalHeight: number;
  matchedRatio: AspectRatio;
  processedBlob: Blob;
  filename: string;
}

