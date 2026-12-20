/** Kompresi gambar di sisi browser ke WebP dengan target ukuran maksimum. */

export const ALLOWED_UPLOAD_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_UPLOAD_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB sebelum dikompres
export const TARGET_WEBP_BYTES = 300 * 1024; // ~300 KB

export interface CompressedImage {
  blob: Blob;
  width: number;
  height: number;
  beforeBytes: number;
  afterBytes: number;
}

interface CompressOptions {
  maxBytes?: number;
  maxDimension?: number;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gambar tidak dapat dibaca.'));
    };
    img.src = url;
  });
}

function canvasToWebp(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/webp', quality);
  });
}

/**
 * Mengubah gambar JPG/PNG/WebP menjadi WebP di browser.
 * Kualitas diturunkan bertahap, lalu dimensi diperkecil bila masih melebihi target.
 */
export async function compressToWebp(
  file: File,
  options: CompressOptions = {},
): Promise<CompressedImage> {
  const maxBytes = options.maxBytes ?? TARGET_WEBP_BYTES;
  const maxDimension = options.maxDimension ?? 1600;

  if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
    throw new Error('Format berkas tidak didukung. Gunakan gambar JPG, PNG, atau WebP.');
  }
  if (file.size > MAX_UPLOAD_INPUT_BYTES) {
    throw new Error('Ukuran gambar melebihi 15 MB. Perkecil gambar terlebih dahulu.');
  }

  const img = await loadImage(file);
  let scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
  let bestBlob: Blob | null = null;

  for (let attempt = 0; attempt < 6; attempt++) {
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Browser tidak mendukung pengolahan gambar.');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);

    for (const quality of [0.86, 0.78, 0.7, 0.62, 0.54, 0.46]) {
      const blob = await canvasToWebp(canvas, quality);
      if (!blob) throw new Error('Browser tidak mendukung format WebP.');
      bestBlob = blob;
      if (blob.size <= maxBytes) {
        return {
          blob,
          width,
          height,
          beforeBytes: file.size,
          afterBytes: blob.size,
        };
      }
    }
    scale *= 0.8;
  }

  if (!bestBlob) throw new Error('Gagal mengompres gambar.');
  return {
    blob: bestBlob,
    width: Math.max(1, Math.round(img.naturalWidth * scale)),
    height: Math.max(1, Math.round(img.naturalHeight * scale)),
    beforeBytes: file.size,
    afterBytes: bestBlob.size,
  };
}
