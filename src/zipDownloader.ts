import JSZip from 'jszip';
import { ProcessedImage } from './types';

/**
 * Create a ZIP file from processed images and trigger download
 */
export async function downloadAsZip(processedImages: ProcessedImage[]): Promise<void> {
  const zip = new JSZip();
  
  // Add all processed images to ZIP
  for (const processed of processedImages) {
    zip.file(processed.filename, processed.processedBlob);
  }
  
  // Generate ZIP blob
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  
  // Create download link
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `processed-images-${Date.now()}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up
  URL.revokeObjectURL(url);
}

