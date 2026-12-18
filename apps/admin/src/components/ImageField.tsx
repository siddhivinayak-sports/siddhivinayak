import { useRef, useState } from 'react';
import { Camera, ImageOff, Images, Link2, Loader2, Trash2, Upload } from 'lucide-react';
import { isValidImageUrl, uploadImage } from '@/lib/cloudinary';

type SourceMode = 'url' | 'gallery' | 'capture';

const MAX_INPUT_BYTES = 15 * 1024 * 1024;

const modeBtn = (active: boolean) =>
  `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[11px] font-bold uppercase tracking-wider transition-colors ${
    active
      ? 'bg-teal-deep text-cream border-teal-deep'
      : 'bg-white text-teal-deep border-teal-deep/15 hover:border-teal-deep'
  }`;

export default function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [mode, setMode] = useState<SourceMode>('url');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const captureRef = useRef<HTMLInputElement>(null);

  const urlInvalid = !isValidImageUrl(value);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Pick an image file (JPG, PNG, WebP or SVG).');
      return;
    }
    if (file.size > MAX_INPUT_BYTES) {
      setError('That image is over 15 MB. Pick a smaller one.');
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const secureUrl = await uploadImage(file);
      onChange(secureUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  function pick(mode_: SourceMode) {
    setMode(mode_);
    setError(null);
    if (mode_ === 'gallery') galleryRef.current?.click();
    if (mode_ === 'capture') captureRef.current?.click();
  }

  const hiddenInputCls = 'hidden';

  return (
    <div>
      <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-deep/60 mb-1">
        Image
      </span>
      <div className="flex items-start gap-3">
        {/* Preview */}
        <div className="w-20 h-20 shrink-0 rounded-xl border border-teal-deep/15 bg-white flex items-center justify-center overflow-hidden">
          {value && !urlInvalid ? (
            <img src={value} alt="" className="w-full h-full object-contain p-1" />
          ) : (
            <ImageOff className="w-6 h-6 text-teal-deep/30" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          {/* Source modes */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Image source">
            <button type="button" onClick={() => pick('url')} className={modeBtn(mode === 'url')} aria-pressed={mode === 'url'}>
              <Link2 className="w-3.5 h-3.5" />
              <span>URL</span>
            </button>
            <button
              type="button"
              onClick={() => pick('gallery')}
              disabled={uploading}
              className={modeBtn(mode === 'gallery')}
              aria-pressed={mode === 'gallery'}
            >
              <Images className="w-3.5 h-3.5" />
              <span>Gallery</span>
            </button>
            <button
              type="button"
              onClick={() => pick('capture')}
              disabled={uploading}
              className={modeBtn(mode === 'capture')}
              aria-pressed={mode === 'capture'}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Capture</span>
            </button>
          </div>
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                setError(null);
              }}
              disabled={uploading}
              className="mt-2 inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider text-red-700 hover:bg-red-50 transition-colors disabled:opacity-50"
              aria-label="Remove image"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          )}

          {mode === 'url' ? (
            <input
              type="url"
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                setError(null);
              }}
              placeholder="https://res.cloudinary.com/..."
              aria-label="Image URL"
              aria-invalid={urlInvalid}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-teal-deep focus:outline-none ${
                urlInvalid ? 'border-red-400 focus:border-red-500' : 'border-teal-deep/15 focus:border-teal-deep'
              }`}
            />
          ) : (
            <p className="text-xs text-teal-deep/60 leading-relaxed">
              {uploading ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-teal-deep">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Compressing &amp; uploading...
                </span>
              ) : mode === 'gallery' ? (
                'Pick an image from this device. Large photos are resized to 1200px and compressed before upload.'
              ) : (
                'Take a photo of the product. Photos are resized to 1200px and compressed before upload.'
              )}
            </p>
          )}

          {mode !== 'url' && !uploading && (
            <button
              type="button"
              onClick={() => pick(mode)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-teal-deep/20 text-teal-deep text-[11px] font-bold uppercase tracking-wider hover:border-teal-deep transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{mode === 'gallery' ? 'Choose from gallery' : 'Open camera'}</span>
            </button>
          )}

          {mode === 'url' && urlInvalid && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              Enter an https image URL (Cloudinary link or a direct .jpg/.png/.webp link).
            </p>
          )}
          {error && (
            <p role="alert" className="text-xs font-semibold text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Hidden device pickers: gallery vs camera capture */}
      <input
        ref={galleryRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        className={hiddenInputCls}
        aria-label="Choose image from gallery"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          void handleFile(file);
        }}
      />
      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="environment"
        className={hiddenInputCls}
        aria-label="Capture image with camera"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          void handleFile(file);
        }}
      />
    </div>
  );
}
