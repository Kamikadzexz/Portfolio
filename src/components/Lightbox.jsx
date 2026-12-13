import { useEffect } from 'react';
import { resolveAsset } from '../data/portfolioData';

export default function Lightbox({ isOpen, photos, currentIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add('lightbox-open');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate(-1);
      if (event.key === 'ArrowRight') onNavigate(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('lightbox-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNavigate]);

  if (!isOpen || !photos.length) return null;

  const currentPhoto = photos[currentIndex];

  return (
    <div
      className="lightbox open"
      role="dialog"
      aria-modal="true"
      aria-label="Podgląd zdjęcia"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        className="lightbox-close"
        type="button"
        aria-label="Zamknij podgląd"
        onClick={onClose}
      >
        &times;
      </button>

      <button
        className="lightbox-arrow lightbox-prev"
        type="button"
        aria-label="Poprzednie zdjęcie"
        onClick={() => onNavigate(-1)}
      >
        &#8592;
      </button>

      <figure className="lightbox-content">
        <img
          className="lightbox-image"
          src={resolveAsset(currentPhoto.src)}
          alt={currentPhoto.alt}
        />
        <figcaption className="lightbox-caption">{currentPhoto.exif}</figcaption>
      </figure>

      <button
        className="lightbox-arrow lightbox-next"
        type="button"
        aria-label="Następne zdjęcie"
        onClick={() => onNavigate(1)}
      >
        &#8594;
      </button>
    </div>
  );
}