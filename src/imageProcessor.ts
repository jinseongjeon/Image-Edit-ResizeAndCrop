import { AspectRatio, ResolutionMode } from './types';
import { findClosestRatio } from './aspectRatios';

/**
 * Process a single image: resize and crop to match the closest aspect ratio
 * Implements CSS object-fit: cover behavior (FILL/COVER)
 * - Scales image so BOTH target width and height are fully covered
 * - Crops overflow, centered by default
 * - No distortion allowed
 */
export async function processImage(
  file: File,
  mode: ResolutionMode
): Promise<{
  originalWidth: number;
  originalHeight: number;
  matchedRatio: AspectRatio;
  processedBlob: Blob;
  filename: string;
}> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    
    img.onload = () => {
      URL.revokeObjectURL(url);
      
      const originalWidth = img.width;
      const originalHeight = img.height;
      
      // Find closest matching ratio from the selected mode's table
      const matchedRatio = findClosestRatio(originalWidth, originalHeight, mode);
      
      // Create canvas for processing
      const canvas = document.createElement('canvas');
      canvas.width = matchedRatio.width;
      canvas.height = matchedRatio.height;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }
      
      // Calculate scale to cover both dimensions (object-fit: cover)
      // Scale factor must be the larger of the two ratios to ensure both dimensions are covered
      const scaleX = matchedRatio.width / originalWidth;
      const scaleY = matchedRatio.height / originalHeight;
      const scale = Math.max(scaleX, scaleY);
      
      // Calculate scaled dimensions
      const scaledWidth = originalWidth * scale;
      const scaledHeight = originalHeight * scale;
      
      // Calculate source crop position (centered)
      const sourceX = (scaledWidth - matchedRatio.width) / 2 / scale;
      const sourceY = (scaledHeight - matchedRatio.height) / 2 / scale;
      const sourceWidth = matchedRatio.width / scale;
      const sourceHeight = matchedRatio.height / scale;
      
      // Draw image with crop (object-fit: cover equivalent)
      ctx.drawImage(
        img,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        matchedRatio.width,
        matchedRatio.height
      );
      
      // Convert to blob
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to create blob'));
            return;
          }
          
          // Generate filename: originalFilename__{ratio}_{width}x{height}.jpg
          // Keep existing naming pattern (no model suffix needed - mode is visible in UI)
          const originalName = file.name.replace(/\.[^/.]+$/, ''); // Remove extension
          const filename = `${originalName}__${matchedRatio.ratio.replace(':', 'x')}_${matchedRatio.width}x${matchedRatio.height}.jpg`;
          
          resolve({
            originalWidth,
            originalHeight,
            matchedRatio,
            processedBlob: blob,
            filename,
          });
        },
        'image/jpeg',
        0.95 // High quality JPEG
      );
    };
    
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    
    img.src = url;
  });
}

/**
 * Process multiple images in batch
 * Uses async processing to avoid UI freezing
 * All images use the same resolution mode
 */
export async function processBatch(
  files: File[],
  mode: ResolutionMode
): Promise<Array<{
  file: File;
  originalWidth: number;
  originalHeight: number;
  matchedRatio: AspectRatio;
  processedBlob: Blob;
  filename: string;
}>> {
  const results = [];
  
  // Process images with small delays to prevent UI freezing
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    try {
      const result = await processImage(file, mode);
      results.push({
        file,
        ...result,
      });
      
      // Yield to browser to prevent freezing (process in chunks)
      if (i % 10 === 0) {
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    } catch (error) {
      console.error(`Failed to process ${file.name}:`, error);
      // Continue processing other images even if one fails
    }
  }
  
  return results;
}

