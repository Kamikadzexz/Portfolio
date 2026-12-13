import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatusMessage(
      `Dzięki za wiadomość, ${formData.name}! Odezwę się najszybciej jak to możliwe.`
    );
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatusMessage(''), 5000);
  };

  return (
    <section className="section" id="kontakt">
      <div className="container">
        <div className="contact-box reveal">
          <div className="contact-info">
            <span className="eyebrow">05 // KONTAKT</span>
            <h2>Zarezerwuj termin sesji</h2>
            <p>
              Masz pomysł na sesję swojego klasyka, potrzebujesz klimatycznych portretów
              lub chcesz nawiązać współpracę? Napisz przez formularz lub bezpośrednio w
              wiadomości prywatnej na Instagramie.
            </p>
            <div className="contact-meta">
              <p>
                <strong>Lokalizacja:</strong> Lublin, Polska
              </p>
              <p>
                <strong>Instagram:</strong>{' '}
                <a
                  href="https://instagram.com/antymon.visuals"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @antymon.visuals
                </a>
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="name">Imię / Nick</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Np. Kamil"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">E-mail lub @Instagram</label>
              <input
                type="text"
                id="email"
                name="email"
                required
                placeholder="kontakt@domena.pl lub @twoj_profil"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="message">Opis sesji (auto / portret / termin)</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Napisz, co chciałbyś sfotografować..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Wyślij zapytanie
            </button>
            {statusMessage && <p className="form-status">{statusMessage}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}