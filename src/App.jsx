import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import GalleryView from './components/GalleryView';
import Lightbox from './components/Lightbox';
import Workshop from './components/Workshop';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import {
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  PORTFOLIO_CATEGORIES,
  WORKSHOP_ITEMS,
} from './data/portfolioData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    photos: [],
    currentIndex: 0,
  });

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activePage]);

  const handleNavigate = (page, sectionId = null) => {
    setActivePage(page);

    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openLightbox = (photos, index) => {
    setLightbox({
      isOpen: true,
      photos,
      currentIndex: index,
    });
  };

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const navigateLightbox = useCallback((direction) => {
    setLightbox((prev) => {
      if (!prev.photos.length) return prev;
      const nextIndex =
        (prev.currentIndex + direction + prev.photos.length) % prev.photos.length;
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  const activeCategoryObj = PORTFOLIO_CATEGORIES.find((c) => c.id === activePage);

  return (
    <>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {activePage === 'home' ? (
        <main>
          <Hero onExplorePortfolio={() => handleNavigate('home', 'portfolio')} />
          <About />
          <Portfolio
            categories={PORTFOLIO_CATEGORIES}
            onOpenCategory={(categoryId) => handleNavigate(categoryId)}
          />
          <Workshop items={WORKSHOP_ITEMS} />
          <Faq items={FAQ_ITEMS} />
          <Contact />
        </main>
      ) : (
        <GalleryView
          category={activeCategoryObj}
          allCategories={PORTFOLIO_CATEGORIES}
          photos={GALLERY_PHOTOS[activePage] || []}
          onSelectCategory={(catId) => handleNavigate(catId)}
          onBackHome={() => handleNavigate('home', 'portfolio')}
          onOpenLightbox={openLightbox}
        />
      )}

      <Footer onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      <Lightbox
        isOpen={lightbox.isOpen}
        photos={lightbox.photos}
        currentIndex={lightbox.currentIndex}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </>
  );
}