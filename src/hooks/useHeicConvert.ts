import { useCallback } from 'react';

export function useHeicConvert() {
  const convertIfNeeded = useCallback(async (file: File): Promise<File> => {
    const isHeic =
      file.type === 'image/heic' ||
      file.type === 'image/heif' ||
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif');

    if (!isHeic) return file;

    try {
      // Dynamically import to keep bundle small
      const heic2any = (await import('heic2any')).default;
      const blob = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 }) as Blob;
      return new File([blob], file.name.replace(/\.(heic|heif)$/i, '.jpg'), {
        type: 'image/jpeg',
      });
    } catch (e) {
      console.error('HEIC conversion failed:', e);
      return file;
    }
  }, []);

  return { convertIfNeeded };
}
