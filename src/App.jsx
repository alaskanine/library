import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import BookingsProvider from './context/BookingsProvider';
import Layout from './components/Layout';
import Home from './pages/Home';

// інші сторінки вантажаться лише при першому відкритті
const Contacts = lazy(() => import('./pages/Contacts'));
const Catalog = lazy(() => import('./pages/Catalog'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Bookings = lazy(() => import('./pages/Bookings'));

export default function App() {
  return (
    <BookingsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog/:topicId?" element={<Catalog />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
      </Routes>
    </BookingsProvider>
  );
}
