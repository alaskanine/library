import { TOPICS } from './topics';

// Головне меню сайту; пункти з children показують підменю
export const MENU = [
  { to: '/', label: 'Головна' },
  {
    to: '/catalog',
    label: 'Каталог',
    children: TOPICS.map(({ id, title }) => ({ to: `/catalog/${id}`, label: title })),
  },
  { to: '/gallery', label: 'Галерея' },
  { to: '/bookings', label: 'Мої бронювання' },
  { to: '/contacts', label: 'Контакти' },
];
