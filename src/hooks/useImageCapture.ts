import { useCallback } from 'react';
import html2canvas from 'html2canvas';

export function useImageCapture() {
  const captureElement = useCallback(async (elementId: string): Promise<Blob | null> => {
    const el = document.getElementById(elementId);
    if (!el) return null;

    const canvas = await html2canvas(el, {
      useCORS: true,
      allowTaint: true,
      scale: 2,
      backgroundColor: null,
      logging: false,
      width: el.offsetWidth,
      height: el.offsetHeight,
    });

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    });
  }, []);

  const downloadImage = useCallback(async (elementId: string, filename: string) => {
    const blob = await captureElement(elementId);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, [captureElement]);

  return { captureElement, downloadImage };
}
