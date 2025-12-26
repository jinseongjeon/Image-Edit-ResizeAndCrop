import { useState, useCallback } from 'react';
import { ProcessedImage, ResolutionMode } from './types';
import { processBatch } from './imageProcessor';
import { downloadAsZip } from './zipDownloader';
import './App.css';

function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  const [progress, setProgress] = useState(0);
  const [resolutionMode, setResolutionMode] = useState<ResolutionMode>('pro'); // Default: Pro-Image

  const handleFileSelect = useCallback((selectedFiles: FileList | null) => {
    if (!selectedFiles) return;
    
    const fileArray = Array.from(selectedFiles);
    
    // Validate: 1 to 100 images
    if (fileArray.length === 0) {
      alert('Please select at least 1 image');
      return;
    }
    
    if (fileArray.length > 100) {
      alert('Maximum 100 images allowed');
      return;
    }
    
    // Validate image files
    const imageFiles = fileArray.filter(file => file.type.startsWith('image/'));
    if (imageFiles.length !== fileArray.length) {
      alert('Some files are not images and will be skipped');
    }
    
    setFiles(imageFiles);
    setProcessedImages([]);
    setProgress(0);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleFileSelect(e.dataTransfer.files);
  }, [handleFileSelect]);

  const handleProcess = useCallback(async () => {
    if (files.length === 0) {
      alert('Please select images first');
      return;
    }

    setProcessing(true);
    setProgress(0);
    setProcessedImages([]);

    try {
      // Process with progress updates
      const total = files.length;
      const results: ProcessedImage[] = [];
      
      // Process in batches to show progress
      // All images use the same resolution mode
      for (let i = 0; i < files.length; i += 10) {
        const batch = files.slice(i, i + 10);
        const batchResults = await processBatch(batch, resolutionMode);
        results.push(...batchResults);
        setProgress(Math.round(((i + batch.length) / total) * 100));
        
        // Small delay to allow UI updates
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      setProcessedImages(results);
      setProgress(100);
    } catch (error) {
      console.error('Processing error:', error);
      alert('An error occurred during processing');
    } finally {
      setProcessing(false);
    }
  }, [files, resolutionMode]);

  const handleDownload = useCallback(async () => {
    if (processedImages.length === 0) {
      alert('No processed images to download');
      return;
    }

    try {
      await downloadAsZip(processedImages);
    } catch (error) {
      console.error('Download error:', error);
      alert('An error occurred during download');
    }
  }, [processedImages]);

  const handleReset = useCallback(() => {
    setFiles([]);
    setProcessedImages([]);
    setProgress(0);
  }, []);

  const handleModeChange = useCallback((mode: ResolutionMode) => {
    setResolutionMode(mode);
    // Clear processed images when mode changes
    setProcessedImages([]);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Image Resizer</h1>
        <p>Automatically resize and crop images to predefined aspect ratios</p>
      </header>

      <main className="main">
        {/* Resolution Mode Selector */}
        <div className="mode-selector-container">
          <label className="mode-selector-label">Resolution Preset:</label>
          <div className="mode-selector">
            <button
              className={`mode-button ${resolutionMode === 'pro' ? 'active' : ''}`}
              onClick={() => handleModeChange('pro')}
              disabled={processing}
            >
              Gemini-3.0-Pro-Image
            </button>
            <button
              className={`mode-button ${resolutionMode === 'flash' ? 'active' : ''}`}
              onClick={() => handleModeChange('flash')}
              disabled={processing}
            >
              Gemini-2.5-Flash-Image
            </button>
            <button
              className={`mode-button ${resolutionMode === 'seedream' ? 'active' : ''}`}
              onClick={() => handleModeChange('seedream')}
              disabled={processing}
            >
              Seedream-4.5
            </button>
            <button
              className={`mode-button ${resolutionMode === 'kontext' ? 'active' : ''}`}
              onClick={() => handleModeChange('kontext')}
              disabled={processing}
            >
              Flux Kontext
            </button>
          </div>
        </div>
        {files.length === 0 ? (
          <div
            className="drop-zone"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <div className="drop-zone-content">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p>Drag and drop images here</p>
              <p className="drop-zone-hint">or</p>
              <label className="file-input-label">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleFileSelect(e.target.files)}
                  className="file-input"
                />
                Select Images
              </label>
              <p className="drop-zone-info">1-100 images supported</p>
            </div>
          </div>
        ) : (
          <div className="file-list-container">
            <div className="file-list-header">
              <h2>{files.length} image{files.length !== 1 ? 's' : ''} selected</h2>
              <button onClick={handleReset} className="button button-secondary">
                Clear
              </button>
            </div>

            {processing && (
              <div className="progress-container">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="progress-text">Processing... {progress}%</p>
              </div>
            )}

            {!processing && processedImages.length === 0 && (
              <div className="process-button-container">
                <button
                  onClick={handleProcess}
                  className="button button-primary"
                  disabled={files.length === 0}
                >
                  Process Images ({resolutionMode === 'pro' ? 'Pro-Image' : resolutionMode === 'flash' ? 'Flash-Image' : resolutionMode === 'seedream' ? 'Seedream-4.5' : 'Flux Kontext'})
                </button>
              </div>
            )}

            {processedImages.length > 0 && (
              <div className="results-container">
                <div className="results-header">
                  <h3>Processing Complete</h3>
                  <p>{processedImages.length} image{processedImages.length !== 1 ? 's' : ''} processed</p>
                </div>
                <button
                  onClick={handleDownload}
                  className="button button-primary button-large"
                >
                  Download ZIP
                </button>
                <div className="results-preview">
                  {processedImages.slice(0, 10).map((processed, index) => (
                    <div key={index} className="result-item">
                      <p className="result-filename">{processed.filename}</p>
                      <p className="result-info">
                        {processed.originalWidth}×{processed.originalHeight} →{' '}
                        {processed.matchedRatio.width}×{processed.matchedRatio.height} ({processed.matchedRatio.ratio})
                      </p>
                    </div>
                  ))}
                  {processedImages.length > 10 && (
                    <p className="result-more">
                      +{processedImages.length - 10} more image{processedImages.length - 10 !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>All processing happens locally in your browser. No data is uploaded to any server.</p>
      </footer>
    </div>
  );
}

export default App;

