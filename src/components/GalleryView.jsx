import { useState } from 'react';
import { resolveAsset } from '../data/portfolioData';

export default function GalleryView({
  category,
  allCategories,
  photos,
  onSelectCategory,
  onBackHome,
  onOpenLightbox,
}) {
  const [selectedGear, setSelectedGear] = useState('all');

  const availableGears = ['all', ...new Set(photos.map((photo) => photo.gear))];

  const filteredPhotos =
    selectedGear === 'all'
      ? photos
      : photos.filter((photo) => photo.gear === selectedGear);

  const nextCategoryObj = allCategories.find((c) => c.id === category.nextCategory);

  const handleCategorySwitch = (catId) => {
    setSelectedGear('all');
    onSelectCategory(catId);
  };

  return (
    <>
      <section className="subpage-hero">
        <div className="glow-backdrop"></div>
        <div className="container">
          <span className="eyebrow">PORTFOLIO // {category.tag.toUpperCase()}</span>
          <h1>{category.title}</h1>
          <p className="hero-subtitle">{category.subtitle}</p>

          <div className="portfolio-filters subpage-filters">
            <button type="button" className="filter-btn" onClick={onBackHome}>
              &larr; Powrót do Portfolio
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn ${cat.id === category.id ? 'active' : ''}`}
                onClick={() => handleCategorySwitch(cat.id)}
              >
                {cat.tag} ({cat.count})
              </button>
            ))}
          </div>

          <div className="gear-filter-bar">
            <span className="gear-filter-label">
              Filtr optyki / światła ({filteredPhotos.length}/{photos.length}):
            </span>
            <div className="gear-filter-buttons">
              {availableGears.map((gear) => (
                <button
                  key={gear}
                  type="button"
                  className={`gear-chip ${selectedGear === gear ? 'active' : ''}`}
                  onClick={() => setSelectedGear(gear)}
                >
                  {gear === 'all' ? 'Wszystkie szkła' : gear}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="section">
        <div className="container">
          <div className="photo-gallery-grid">
            {filteredPhotos.map((photo, index) => (
              <figure key={photo.src} className="gallery-item reveal visible">
                <img
                  src={resolveAsset(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  onClick={() => onOpenLightbox(filteredPhotos, index)}
                />
                <figcaption className="exif-bar">{photo.exif}</figcaption>
              </figure>
            ))}
          </div>

          <div className="subpage-bottom-nav">
            <button type="button" className="btn btn-outline" onClick={onBackHome}>
              &larr; Wróć do strony głównej
            </button>
            {nextCategoryObj && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleCategorySwitch(nextCategoryObj.id)}
              >
                Następna galeria: {nextCategoryObj.tag} ({nextCategoryObj.count}) &rarr;
              </button>
            )}
          </div>
        </div>
      </main>
    </>
  );
}