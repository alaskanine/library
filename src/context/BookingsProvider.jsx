import { useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { todayISO } from '../utils/date';
import { BookingsContext } from './bookingsContext';

// Бронювання користувача зберігаються локально і доступні всім сторінкам
export default function BookingsProvider({ children }) {
  const [bookings, setBookings] = useLocalStorage('library-bookings', []);

  const value = useMemo(() => {
    const today = todayISO();
    // активні бронювання за id книги — для швидкої перевірки доступності
    const bookingsByBook = new Map(bookings.filter((b) => b.to >= today).map((b) => [b.bookId, b]));

    return {
      bookings,
      bookingsByBook,
      addBooking: (booking) => setBookings((prev) => [...prev, { ...booking, id: crypto.randomUUID() }]),
      cancelBooking: (id) => setBookings((prev) => prev.filter((b) => b.id !== id)),
    };
  }, [bookings, setBookings]);

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}
