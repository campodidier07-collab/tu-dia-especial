import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MemoryPhoto } from '../config/birthday';

interface PolaroidLightboxProps {
  photos: MemoryPhoto[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Accessible modal viewer for inspecting a Polaroid memory in full size with
 * keyboard Escape / arrow navigation.
 */
export function PolaroidLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: PolaroidLightboxProps) {
  const photo = photos[activeIndex];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
      if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, onSelectIndex, photos.length]);

  if (!photo) return null;

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Recuerdo: ${photo.caption}`}
      onClick={onClose}
    >
      <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-topbar">
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Cerrar recuerdo"
          >
            <X size={18} />
          </button>
        </div>

        <figure className="polaroid lightbox-polaroid">
          <div className="lightbox-polaroid__media">
            <img src={photo.src} alt={photo.caption} />
          </div>
          <figcaption className="polaroid__caption">{photo.caption}</figcaption>
        </figure>

        <div className="lightbox-nav">
          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="lightbox-counter">
            {activeIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
            aria-label="Siguiente foto"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
