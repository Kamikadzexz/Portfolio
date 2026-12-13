import { useState } from 'react';
import { resolveAsset } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'moto', label: 'Motoryzacja' },
  { id: 'night', label: 'Nocne Miasto' },
  { id: 'portrait', label: 'Portret Vintage' },
];

export default function Portfolio({ categories, onOpenCategory }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((item) => item.id === activeFilter);

  return (
    <section className="section section-alt" id="portfolio">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">02 // WYBRANE KADRY</span>
          <h2>Portfolio</h2>
          <p>Kliknij w wybrany kafelek, aby otworzyć pełną galerię tematyczną.</p>
        </div>

        <div className="portfolio-filters reveal">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="portfolio-card reveal visible"
              onClick={() => onOpenCategory(category.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenCategory(category.id);
                }
              }}
            >
              <div className="portfolio-img-wrap">
                <img src={resolveAsset(category.cover)} alt={category.coverAlt} />
              </div>
              <div className="portfolio-info">
                <span className="portfolio-tag">
                  {category.tag} ({category.count})
                </span>
                <h3>{category.title}</h3>
                <p className="exif-bar">{category.exif}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}