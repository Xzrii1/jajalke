export function OpenBook() {
  return (
    <div className="book-stage" aria-hidden="true">
      <div className="book-shadow" />

      <div className="book-3d">
        <div className="book-cover" />

        <div className="book-page book-page--left">
          <div className="book-page__inner">
            <p className="book-page__label">Perpustakaan sekolah</p>
            <p className="book-page__title">Koleksi buku</p>
            <span className="book-line book-line--orange" />
            <span className="book-line" />
            <span className="book-line" />
            <span className="book-line book-line--short" />
          </div>
        </div>

        <div className="book-page book-page--right">
          <div className="book-page__inner">
            <span className="book-line book-line--short" />
            <span className="book-line" />
            <span className="book-line" />
            <span className="book-line book-line--orange" />
            <span className="book-line" />
            <span className="book-line book-line--short" />
          </div>
        </div>

        <div className="book-flip book-flip--1" />
        <div className="book-flip book-flip--2" />
        <div className="book-flip book-flip--3" />
        <div className="book-spine" />
        <div className="bookmark" />
      </div>
    </div>
  );
}
