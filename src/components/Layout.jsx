import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import StatusMessage from './StatusMessage';

// Каркас усіх сторінок: липка шапка + контент поточної сторінки
export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Header />
      <main className="content">
        {/* key: при зміні сторінки компонент створюється заново, тож фільтри скидаються */}
        <Suspense key={pathname} fallback={<StatusMessage type="loading" text="Завантаження…" />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}