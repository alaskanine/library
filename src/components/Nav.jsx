import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MENU } from '../data/menu';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="nav" aria-label="Головне меню">
      <button type="button" className="nav__burger" aria-expanded={open} aria-label="Меню" onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>

      <ul className={`nav__list${open ? ' is-open' : ''}`}>
        {MENU.map((item) => (
          <li key={item.label} className={`nav__item${item.children ? ' has-submenu' : ''}`}>
            <NavLink to={item.to} end={item.to === '/'} className="nav__link" onClick={close}>{item.label}</NavLink>
            {item.children && (
              <ul className="nav__submenu">
                {item.children.map((child) => (
                  <li key={child.to}>
                    <NavLink to={child.to} className="nav__sublink" onClick={close}>{child.label}</NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
