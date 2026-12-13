import { useEffect, useState } from 'react';

export default function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page, sectionId = null) => {
    setMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container nav-container">
        <button
          type="button"
          className="logo"
          onClick={() => handleLinkClick('home', 'hero')}
        >
          <span className="logo-badge">Sb 51</span>
          <span className="logo-text">
            ANTYMON<span className="accent">.VISUALS</span>
          </span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
          {activePage === 'home' ? (
            <ul>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'o-mnie')}>
                  O mnie
                </button>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'portfolio')}>
                  Portfolio
                </button>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'warsztat')}>
                  Warsztat
                </button>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'faq')}>
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'kontakt')}>
                  Kontakt
                </button>
              </li>
            </ul>
          ) : (
            <ul>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'hero')}>
                  &larr; Strona główna
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link ${activePage === 'moto' ? 'active' : ''}`}
                  onClick={() => handleLinkClick('moto')}
                >
                  Motoryzacja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link ${activePage === 'night' ? 'active' : ''}`}
                  onClick={() => handleLinkClick('night')}
                >
                  Uliczne Zdjęcia
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link ${activePage === 'portrait' ? 'active' : ''}`}
                  onClick={() => handleLinkClick('portrait')}
                >
                  Portrety
                </button>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={() => handleLinkClick('home', 'kontakt')}>
                  Kontakt
                </button>
              </li>
            </ul>
          )}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          id="menuToggle"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}