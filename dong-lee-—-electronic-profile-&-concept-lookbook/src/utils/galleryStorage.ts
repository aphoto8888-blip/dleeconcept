import { ConceptTreatment, UploadedGalleryItem } from '../data/profileData';

const STORAGE_KEY = 'dlee_concept_gallery_v1';
const CONCEPTS_STORAGE_KEY = 'dlee_custom_concepts_v1';

export function loadCustomGallery(): UploadedGalleryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveCustomGallery(items: UploadedGalleryItem[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function loadCustomConcepts(): ConceptTreatment[] {
  try {
    const raw = localStorage.getItem(CONCEPTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveCustomConcepts(concepts: ConceptTreatment[]): boolean {
  try {
    localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(concepts));
    return true;
  } catch {
    return false;
  }
}

/**
 * Compresses an uploaded image file in-browser via Canvas so photos saved from
 * Facebook or local devices fit cleanly in localStorage while preserving crisp detail.
 */
export function compressImageFile(file: File, maxDimension = 1280, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp hình ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
