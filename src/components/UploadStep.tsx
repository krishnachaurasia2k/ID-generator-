import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHeicConvert } from '../hooks/useHeicConvert';

interface UploadStepProps {
  onPhotoSelected: (dataUrl: string, file: File) => void;
}

export default function UploadStep({ onPhotoSelected }: UploadStepProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { convertIfNeeded } = useHeicConvert();

  const processFile = useCallback(async (file: File) => {
    setError('');
    
    // Flexible image format check
    const isImageType = file.type ? file.type.startsWith('image/') : false;
    const isImageExt = /\.(jpg|jpeg|png|webp|heic|heif|gif|svg|avif)$/i.test(file.name);
    
    if (!isImageType && !isImageExt) {
      setError('Please upload a valid image (JPG, PNG, HEIC, WEBP).');
      return;
    }
    
    if (file.size > 25 * 1024 * 1024) {
      setError('Photo is too large. Please select an image under 25MB.');
      return;
    }

    setIsConverting(true);
    try {
      // 1. Convert HEIC if necessary
      const finalFile = await convertIfNeeded(file);
      
      // 2. Read file as Data URL (base64) for maximum compatibility with html2canvas and <img>
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          onPhotoSelected(result, finalFile);
        } else {
          setError('Could not read image file.');
        }
        setIsConverting(false);
      };
      reader.onerror = () => {
        setError('Error reading file.');
        setIsConverting(false);
      };
      reader.readAsDataURL(finalFile);
    } catch (err) {
      console.error('File process error:', err);
      setError('Failed to process image. Please try another photo.');
      setIsConverting(false);
    }
  }, [convertIfNeeded, onPhotoSelected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    // Reset input value so re-uploading the same file triggers onChange again
    e.target.value = '';
  };

  return (
    <div className="upload-step">
      <motion.div
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); }}
        onDrop={handleDrop}
        onClick={() => !isConverting && inputRef.current?.click()}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        animate={isDragging ? { borderColor: '#e8347a', backgroundColor: 'rgba(232,52,122,0.08)' } : {}}
        transition={{ duration: 0.2 }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.heic,.heif"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <AnimatePresence mode="wait">
          {isConverting ? (
            <motion.div key="loading" className="drop-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div
                className="upload-spinner"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                ⚡
              </motion.div>
              <p className="drop-label">Processing your photo...</p>
            </motion.div>
          ) : (
            <motion.div key="idle" className="drop-content" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <motion.div
                className="upload-icon"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              >
                📸
              </motion.div>
              <p className="drop-label">Drop your photo here</p>
              <p className="drop-sublabel">or tap to browse</p>
              <div className="drop-formats">JPG · PNG · HEIC (iPhone) · WEBP</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            className="upload-error"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ⚠️ {error}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="upload-hint">Your photo stays on your device — nothing is uploaded to any server.</p>
    </div>
  );
}
