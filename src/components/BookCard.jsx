export default function BookCard({ book, onBook }) {
  const { available, mine, label } = book.availability;

  return (
    <article className="book">
      <div className="book__cover" style={{ '--cover': book.color }} aria-hidden="true">
        <span className="book__cover-title">{book.title}</span>
        <span className="book__cover-author">{book.author}</span>
      </div>
      <div className="book__body">
        <p className="book__topic">{book.topicTitle}</p>
        <h3 className="book__title">{book.title}</h3>
        <p className="book__meta">{book.author}, {book.year}</p>
        <p className={`badge badge--${available ? 'ok' : mine ? 'mine' : 'busy'}`}>{label}</p>
        <button type="button" className="btn btn--block" disabled={!available} onClick={() => onBook(book)}>
          {available ? 'Забронювати' : 'Недоступна'}
        </button>
      </div>
    </article>
  );
}
