import { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
}

interface ImageModalProps {
  isOpen: boolean;
  src: string;
  alt: string;
  images?: GalleryImage[];
  onClose: () => void;
}

export default function ImageModal({
  isOpen,
  src,
  alt,
  images = [],
  onClose,
}: ImageModalProps) {
  const gallery = images.length > 0 ? images : [{ src, alt }];

  const initialIndex = Math.max(
    0,
    gallery.findIndex((image) => image.src === src)
  );

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  const currentImage = gallery[currentIndex];
  const hasMultipleImages = gallery.length > 1;

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setZoomed(false);
    }
  }, [isOpen, src, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();

      if (event.key === 'ArrowRight' && hasMultipleImages) {
        setCurrentIndex((prev) => (prev + 1) % gallery.length);
        setZoomed(false);
      }

      if (event.key === 'ArrowLeft' && hasMultipleImages) {
        setCurrentIndex(
          (prev) => (prev - 1 + gallery.length) % gallery.length
        );
        setZoomed(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, gallery.length, hasMultipleImages, onClose]);

  if (!isOpen || !currentImage) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % gallery.length);
    setZoomed(false);
  };

  const previousImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + gallery.length) % gallery.length
    );
    setZoomed(false);
  };

  return (
    <div
      data-lightbox="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-3 sm:p-6 animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      {/* TOP BAR */}

      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 sm:px-10 py-5 border-b border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-yellow-500/50 flex items-center justify-center">
            <Maximize2 size={15} className="text-yellow-500" />
          </div>

          <div>
            <p className="text-white text-xs font-semibold tracking-[0.2em] uppercase">
              Vintana Gallery
            </p>
            <p className="text-white/40 text-[10px] tracking-widest uppercase mt-1">
              Premium Collection
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center border border-white/15 text-white/70 hover:text-yellow-500 hover:border-yellow-500 transition-all"
          aria-label="Close gallery"
        >
          <X size={22} />
        </button>
      </div>

      {/* IMAGE AREA */}

      <div
        className="relative w-full max-w-6xl h-[75vh] sm:h-[80vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* PREVIOUS */}

        {hasMultipleImages && (
          <button
            onClick={previousImage}
            className="absolute left-0 sm:left-3 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-black/60 border border-white/15 text-white hover:text-yellow-500 hover:border-yellow-500 transition-all"
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>
        )}

        {/* PHOTO */}

        <img
          key={currentImage.src}
          src={currentImage.src}
          alt={currentImage.alt}
          className={`max-w-[85%] max-h-full object-contain transition-transform duration-500 ${
            zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
          onClick={() => setZoomed(!zoomed)}
          draggable={false}
        />

        {/* NEXT */}

        {hasMultipleImages && (
          <button
            onClick={nextImage}
            className="absolute right-0 sm:right-3 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-black/60 border border-white/15 text-white hover:text-yellow-500 hover:border-yellow-500 transition-all"
            aria-label="Next image"
          >
            <ChevronRight size={26} />
          </button>
        )}
      </div>

      {/* BOTTOM BAR */}

      <div
        className="absolute bottom-0 left-0 right-0 px-5 sm:px-10 py-5 border-t border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">

          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {currentImage.alt}
            </p>

            <p className="text-yellow-500/60 text-[10px] tracking-[0.2em] uppercase mt-1">
              Vintana Agency
            </p>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">

            {/* ZOOM */}

            <button
              onClick={() => setZoomed(!zoomed)}
              className="text-white/60 hover:text-yellow-500 transition-colors"
              aria-label="Toggle zoom"
            >
              {zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
            </button>

            {/* COUNTER */}

            <div className="flex items-center gap-2 text-xs tracking-widest">
              <span className="text-yellow-500 font-semibold">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>

              <span className="text-white/30">/</span>

              <span className="text-white/40">
                {String(gallery.length).padStart(2, '0')}
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}