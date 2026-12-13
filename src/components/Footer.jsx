export default function Footer({ onScrollTop }) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>
          &copy; 2026 <strong>Sb 51 ANTYMON.VISUALS</strong> &middot; Lublin. Wszystkie prawa
          zastrzeżone.
        </p>
        <button type="button" className="back-to-top" onClick={onScrollTop}>
          Do góry &uarr;
        </button>
      </div>
    </footer>
  );
}