import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { ARTICLE_IMAGE, ARTICLE_META } from '../data/article';

interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
}

export function ImageLightbox({ open, onClose }: ImageLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) {
      setZoomed(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="عرض الصورة بالحجم الكامل"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-4xl items-center justify-between pb-3 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs font-medium text-zinc-300">
          صورة الكاتب سجاد حسن شمير الغياض
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'تصغير الصورة' : 'تكبير الصورة'}
            className="flex h-9 items-center gap-1.5 border border-zinc-700 bg-zinc-900/80 px-3 text-xs font-medium text-white transition-colors hover:border-[#ff9f31] cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="h-3.5 w-3.5" />
                <span>تصغير</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-3.5 w-3.5" />
                <span>تكبير</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center border border-zinc-700 bg-zinc-900/80 text-white transition-colors hover:border-[#ff9f31] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="flex max-h-[82vh] w-full max-w-4xl items-center justify-center overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={ARTICLE_IMAGE}
          alt={ARTICLE_META.imageCaption}
          referrerPolicy="no-referrer"
          className={`max-h-[80vh] w-auto object-contain transition-transform duration-200 ${
            zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
          onClick={() => setZoomed((z) => !z)}
        />
      </div>

      <p
        className="mt-3 max-w-2xl text-center text-xs text-zinc-400"
        onClick={(e) => e.stopPropagation()}
      >
        {ARTICLE_META.imageCaption}
      </p>
    </div>
  );
}
