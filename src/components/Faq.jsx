import { useState } from 'react';

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="section section-alt" id="faq">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">04 // PYTANIA I ODPOWIEDZI</span>
          <h2>FAQ</h2>
          <p>Najczęstsze pytania dotyczące organizacji sesji w Lublinie i okolicach.</p>
        </div>

        <div className="faq-list reveal">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-symbol">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p>{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}