export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Сторінки каталогу">
      <button type="button" disabled={page === 1} aria-label="Попередня сторінка" onClick={() => onChange(page - 1)}>‹</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={n === page ? 'is-active' : ''}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button type="button" disabled={page === pages} aria-label="Наступна сторінка" onClick={() => onChange(page + 1)}>›</button>
    </nav>
  );
}
