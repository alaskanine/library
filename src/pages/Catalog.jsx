import { useDeferredValue, useMemo, useState } from 'react';
import { useBooks } from '../hooks/useBooks';
import { useBookings } from '../context/bookingsContext';
import { getTopic } from '../data/topics';
import { SORT_OPTIONS, STATUS_OPTIONS, selectBooks } from '../utils/books';
import BookCard from '../components/BookCard';
import BookingModal from '../components/BookingModal';
import Pagination from '../components/Pagination';
import StatusMessage from '../components/StatusMessage';
import { useParams } from 'react-router-dom';
import { todayISO } from '../utils/date';

const PAGE_SIZE = 10;

export default function Catalog() {
  const { topicId } = useParams();
  const topic = getTopic(topicId);
  const { books, loading, error, retry } = useBooks();
  const { bookingsByBook, addBooking } = useBookings();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('title');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const deferredQuery = useDeferredValue(query); // введення в пошук не гальмує інтерфейс

  const items = useMemo(
    () => selectBooks(books, { topicId: topic?.id, query: deferredQuery, status, sort, bookingsByBook, today: todayISO() }),
    [books, topic, deferredQuery, status, sort, bookingsByBook],
  );

  // будь-яка зміна фільтра повертає на першу сторінку
  const onFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  const changePage = (n) => {
    setPage(n);
    window.scrollTo(0, 0);
  };

  const confirmBooking = (booking) => {
    addBooking(booking);
    setSelected(null);
  };

  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = items.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <section className="catalog">
      <h1 className="page-title">{topic ? topic.title : 'Каталог книг'}</h1>

      <div className="toolbar">
        <input
          type="search"
          className="input toolbar__search"
          placeholder="Пошук за назвою або автором…"
          aria-label="Пошук за назвою або автором"
          value={query}
          onChange={onFilter(setQuery)}
        />
        <select className="input" aria-label="Наявність" value={status} onChange={onFilter(setStatus)}>
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select className="input" aria-label="Сортування" value={sort} onChange={onFilter(setSort)}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {loading && <StatusMessage type="loading" text="Завантажуємо каталог…" />}
      {error && <StatusMessage type="error" title="Не вдалося завантажити каталог" text={error.message} onRetry={retry} />}

      {!loading && !error && (
        items.length === 0 ? (
          <StatusMessage title="Нічого не знайдено" text="Спробуйте змінити запит або фільтри." />
        ) : (
          <>
            <p className="catalog__count">Знайдено книг: {items.length}</p>
            <div className="catalog__grid">
              {visible.map((book) => <BookCard key={book.id} book={book} onBook={setSelected} />)}
            </div>
            <Pagination page={current} pages={pages} onChange={changePage} />
          </>
        )
      )}

      {selected && <BookingModal book={selected} onClose={() => setSelected(null)} onConfirm={confirmBooking} />}
    </section>
  );
}