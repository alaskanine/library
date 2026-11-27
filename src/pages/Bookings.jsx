import { Link } from 'react-router-dom';
import { useBookings } from '../context/bookingsContext';
import { formatDate, todayISO } from '../utils/date';
import StatusMessage from '../components/StatusMessage';

export default function Bookings() {
  const { bookings, cancelBooking } = useBookings();
  const today = todayISO();
  const sorted = [...bookings].sort((a, b) => b.from.localeCompare(a.from));

  return (
    <section>
      <h1 className="page-title">Мої бронювання</h1>
      {sorted.length === 0 ? (
        <StatusMessage title="Бронювань поки немає" text="Знайдіть книгу в каталозі та забронюйте її на зручні дати.">
          <Link to="/catalog" className="btn">До каталогу</Link>
        </StatusMessage>
      ) : (
        <ul className="bookings">
          {sorted.map((booking) => {
            const active = booking.to >= today;
            return (
              <li key={booking.id} className={`bookings__item${active ? '' : ' is-past'}`}>
                <div>
                  <h3 className="book__title">{booking.title}</h3>
                  <p className="book__meta">{booking.author}</p>
                  <p>{formatDate(booking.from)} — {formatDate(booking.to)}</p>
                </div>
                <span className={`badge badge--${active ? 'mine' : 'busy'}`}>{active ? 'Активне' : 'Завершене'}</span>
                <button type="button" className="btn btn--ghost" onClick={() => cancelBooking(booking.id)}>
                  {active ? 'Скасувати' : 'Видалити'}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
