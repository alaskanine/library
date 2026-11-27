import { getTopic } from '../data/topics';
import { formatDate } from './date';

const SORTS = {
  title: (a, b) => a.title.localeCompare(b.title, 'uk'),
  author: (a, b) => a.author.localeCompare(b.author, 'uk'),
  year: (a, b) => b.year - a.year,
};

export const SORT_OPTIONS = [
  { value: 'title', label: 'За назвою' },
  { value: 'author', label: 'За автором' },
  { value: 'year', label: 'Спочатку новіші' },
];

export const STATUS_OPTIONS = [
  { value: 'all', label: 'Усі книги' },
  { value: 'available', label: 'В наявності' },
  { value: 'busy', label: 'Видані' },
];

// Одноразова підготовка книги після завантаження: колір обкладинки, назва тематики, ключ пошуку
export function prepareBook(book) {
  const topic = getTopic(book.topic);
  return {
    ...book,
    topicTitle: topic?.title ?? '',
    color: topic?.color ?? '#555',
    searchKey: `${book.title} ${book.author}`.toLowerCase(),
  };
}

// Чи доступна книга: бронювання користувача або дата повернення в майбутньому роблять її недоступною
export function getAvailability(book, booking, today) {
  if (booking) return { available: false, mine: true, label: `Заброньовано вами до ${formatDate(booking.to)}` };
  if (book.returnDate && book.returnDate >= today) {
    return { available: false, label: `Видана, повернення ${formatDate(book.returnDate)}` };
  }
  return { available: true, label: 'В наявності' };
}

// Фільтрація + пошук + сортування в одному проході
export function selectBooks(books, { topicId, query, status, sort, bookingsByBook, today }) {
  const needle = query.trim().toLowerCase();

  return books
    .map((book) => ({ ...book, availability: getAvailability(book, bookingsByBook.get(book.id), today) }))
    .filter((book) => (!topicId || book.topic === topicId)
      && (!needle || book.searchKey.includes(needle))
      && (status === 'all' || book.availability.available === (status === 'available')))
    .sort(SORTS[sort] ?? SORTS.title);
}
