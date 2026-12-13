import { resolveAsset } from '../data/portfolioData';

export default function Hero({ onExplorePortfolio }) {
  return (
    <section className="hero" id="hero">
      <div className="glow-backdrop"></div>
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">LUBLIN / FOTOGRAFIA AUTORSKA</span>
          <h1>Zatrzymuję światło, ruch i surowy klimat chwili.</h1>
          <p className="hero-subtitle">
            Nazywam się <strong>Antymon</strong> i tworzę projekt{' '}
            <strong>@antymon.visuals</strong>. Specjalizuję się w fotografii klasycznej i
            współczesnej motoryzacji, nocnych kadrach miejskich oraz klimatycznym
            portrecie z wykorzystaniem błysku vintage.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onExplorePortfolio}>
              Zobacz portfolio
            </button>
            <a
              href="https://instagram.com/antymon.visuals"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Instagram @antymon.visuals &#8599;
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong className="stat-value">150+</strong>
              <span className="stat-label">Zrealizowanych sesji</span>
            </div>
            <div className="stat-item">
              <strong className="stat-value">RAW</strong>
              <span className="stat-label">Autorski color grading</span>
            </div>
            <div className="stat-item">
              <strong className="stat-value">APS-C</strong>
              <span className="stat-label">Hybrydowy workflow</span>
            </div>
          </div>
        </div>

        <figure className="hero-visual">
          <div className="image-frame">
            <img src={resolveAsset('img/pfp.jpg')} alt="Sesja motoryzacyjna w ruchu" />
          </div>
        </figure>
      </div>
    </section>
  );
}