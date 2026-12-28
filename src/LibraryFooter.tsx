const DAFTAR_PUSTAKA = "https://ropzten.github.io/daftar-pustaka/";
const BAIHE_BOOK = "https://ropzten.github.io/baihe-book/";

export default function LibraryFooter() {
  return (
    <footer className="library-footer">
      <div className="library-footer-card">
        <div className="library-footer-kicker">Daftar pustaka kita</div>
        <nav className="library-footer-nav" aria-label="Tautan daftar pustaka">
          <a href={DAFTAR_PUSTAKA}>Daftar pustaka</a>
          <span className="library-footer-sep" aria-hidden="true">
            ·
          </span>
          <span className="library-footer-current" aria-current="page">
            Fanfic book
          </span>
          <span className="library-footer-sep" aria-hidden="true">
            ·
          </span>
          <a href={BAIHE_BOOK}>Baihe book</a>
        </nav>
      </div>
    </footer>
  );
}
