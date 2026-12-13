export default function Workshop({ items }) {
  return (
    <section className="section" id="warsztat">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">03 // ZAPLECZE TECHNICZNE</span>
          <h2>Warsztat i workflow</h2>
          <p>Sprawdzony sprzęt i powtarzalny proces postprodukcji.</p>
        </div>

        <div className="grid-3">
          {items.map((item) => (
            <article key={item.title} className="card reveal">
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}