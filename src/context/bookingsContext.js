import { createContext, useContext } from 'react';

export const BookingsContext = createContext(null);

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context) throw new Error('useBookings має використовуватися всередині BookingsProvider');
  return context;
}
