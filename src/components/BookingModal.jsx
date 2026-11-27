import { useState } from 'react';
import Modal from './Modal';
import { MAX_BOOKING_DAYS, addDays, todayISO, validatePeriod } from '../utils/date';

export default function BookingModal({ book, onClose, onConfirm }) {
  const today = todayISO();
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(addDays(today, 14));
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const message = validatePeriod(from, to, today);
    if (message) {
      setError(message);
      return;
    }
    onConfirm({ bookId: book.id, title: book.title, author: book.author, from, to });
  };

  return (
    <Modal title="Бронювання книги" onClose={onClose}>
      <p className="modal__lead"><b>{book.title}</b> — {book.author}</p>
      <form className="form" onSubmit={submit} noValidate>
        <label className="form__field">
          Дата початку
          <input type="date" className="input" value={from} min={today} onChange={(e) => setFrom(e.target.value)} required />
        </label>
        <label className="form__field">
          Дата повернення
          <input
            type="date"
            className="input"
            value={to}
            min={from}
            max={from ? addDays(from, MAX_BOOKING_DAYS) : undefined}
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </label>
        <p className="form__hint">Максимальний термін — {MAX_BOOKING_DAYS} днів. Книгу можна забрати в день початку бронювання.</p>
        {error && <p className="form__error" role="alert">{error}</p>}
        <button type="submit" className="btn btn--block">Підтвердити бронювання</button>
      </form>
    </Modal>
  );
}
