import { adminApi } from '@/lib/api';

/**
 * Image upload helpers — mirrors the admin-console mechanics:
 * prepareImage() compresses only when needed (≤1200px & ≤500KB is uploaded as-is),
 * uploadImage() asks the server for a signature then sends the file straight to
 * Cloudinary with signed params. The API secret never touches the browser.
 */
const MAX_EDGE = 1200;
const MAX_BYTES = 500 * 1024;
const WEBP_QUALITY = 0.82;
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

async function decode(file: File): Promise<{ source: ImageBitmap | HTMLImageElement; width: number; height: number; release: () => void }> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() };
    } catch {
      // fall through to <img> decode (Safari quirks)
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read that image.'));
      el.src = url;
    });
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, release: () => URL.revokeObjectURL(url) };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err;
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Returns a File ready to upload. Original file is returned untouched when it is
 * already small enough (≤1200px on its longest edge and ≤500KB); otherwise it is
 * scaled down (never upscaled) and encoded as WebP with transparency, falling back
 * to JPEG on white for browsers without WebP encoding.
 */
export async function prepareImage(file: File): Promise<File> {
  if (file.type === 'image/svg+xml') return file;
  const { source, width, height, release } = await decode(file);
  try {
    const longest = Math.max(width, height);
    if (longest <= MAX_EDGE && file.size <= MAX_BYTES) return file;

    const scale = Math.min(1, MAX_EDGE / longest);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.imageSmoothingQuality = 'high';

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    const webp = await toBlob(canvas, 'image/webp', WEBP_QUALITY);
    if (webp && webp.type === 'image/webp') {
      const name = file.name.replace(IMAGE_EXT, '') || 'image';
      return new File([webp], `${name}.webp`, { type: 'image/webp' });
    }

    // Fallback: JPEG on white (no alpha support).
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    const jpeg = await toBlob(canvas, 'image/jpeg', 0.85);
    if (!jpeg) return file;
    const name = file.name.replace(IMAGE_EXT, '') || 'image';
    return new File([jpeg], `${name}.jpg`, { type: 'image/jpeg' });
  } finally {
    release();
  }
}

/** Compress (if needed), request a server signature, upload directly to Cloudinary, return the secure URL. */
export async function uploadImage(file: File): Promise<string> {
  const prepared = await prepareImage(file);
  const sign = await adminApi.cloudinarySign();

  const form = new FormData();
  form.append('file', prepared);
  form.append('api_key', sign.apiKey);
  form.append('timestamp', String(sign.timestamp));
  form.append('folder', sign.folder);
  form.append('signature', sign.signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const data = (await res.json().catch(() => null)) as { secure_url?: string; error?: { message?: string } } | null;
  if (!res.ok || !data?.secure_url) {
    throw new Error(data?.error?.message ?? 'Image upload failed. Please try again.');
  }
  return data.secure_url;
}

/**
 * URL entry validation: https only, Cloudinary domain allowlisted, otherwise the
 * path must carry a known image extension. Empty is allowed (image is optional).
 */
export function isValidImageUrl(value: string): boolean {
  const url = value.trim();
  if (!url) return true;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (parsed.hostname === 'res.cloudinary.com') return true;
  return IMAGE_EXT.test(parsed.pathname);
}
