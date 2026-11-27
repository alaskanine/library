// Дати зберігаються як рядки 'YYYY-MM-DD': їх можна порівнювати як звичайні рядки
const DAY = 24 * 60 * 60 * 1000;
export const MAX_BOOKING_DAYS = 30;

// 'YYYY-MM-DD' -> Date опівночі за місцевим часом
const parse = (iso) => new Date(`${iso}T00:00`);

export function toISODate(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export const todayISO = () => toISODate(new Date());

export function addDays(iso, days) {
  const date = parse(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export const daysBetween = (from, to) => Math.round((parse(to) - parse(from)) / DAY);

export function formatDate(iso) {
  return parse(iso).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Повертає текст помилки або порожній рядок, якщо період коректний
export function validatePeriod(from, to, today = todayISO()) {
  if (!from || !to) return 'Вкажіть дату початку та дату повернення.';
  if (from < today) return 'Дата початку не може бути в минулому.';
  if (to <= from) return 'Дата повернення має бути пізніше за дату початку.';
  if (daysBetween(from, to) > MAX_BOOKING_DAYS) return `Максимальний термін користування — ${MAX_BOOKING_DAYS} днів.`;
  return '';
}
