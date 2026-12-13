export default function About() {
  return (
    <section className="section" id="o-mnie">
      <div className="container about-grid reveal">
        <figure className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
            alt="Sprzęt fotograficzny Sony"
          />
          <figcaption className="exif-bar">
            Zestaw studyjno-plenerowy &middot; E-Mount &amp; Vintage Flash
          </figcaption>
        </figure>

        <div className="about-content">
          <span className="eyebrow">01 // O MNIE</span>
          <h2>Surowa estetyka zamiast sztucznych filtrów.</h2>
          <p>
            W fotografii szukam autentycznego kontrastu — połączenia głębokich cieni,
            ciepłych refleksów sodowych latarni i precyzyjnie wyciętego z tła detalu. Każde
            zdjęcie przechodzi przez wieloetapowy proces selekcji i autorskiego gradingu w
            oparciu o pliki RAW.
          </p>
          <p>
            Łączę nowoczesną optykę z charakterystycznym, twardym światłem klasycznych
            lamp błyskowych, co nadaje sesjom motoryzacyjnym i portretowym unikalny,
            analogowy sznyt.
          </p>

          <ul className="about-list">
            <li>
              <span>01</span> Sesje klasyków i projektów tuningowych (statyczne oraz rolling shots)
            </li>
            <li>
              <span>02</span> Nocny street photo i architektura miejska
            </li>
            <li>
              <span>03</span> Portret charakteru z błyskiem bezpośrednim i modyfikowanym
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}