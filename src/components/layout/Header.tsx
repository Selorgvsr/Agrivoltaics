import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { logo } from '@/assets/img';
import { NAV_ITEMS, ROUTES } from '@/utils/constants';
import { cn } from '@/utils/helpers';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="site-header">
      {open ? (
        <button type="button" className="site-header__backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
      ) : null}
      <div className="site-header__inner">
        <Link to={ROUTES.home} aria-label="Next Gen Agrivoltaics home" className="site-header__brand">
          <img src={logo} alt="Next Gen Agrivoltaics" className="site-header__logo" width={121} height={88} />
        </Link>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="vh">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="site-header__bars" aria-hidden>
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav id="site-nav" aria-label="Main" className={cn('site-header__nav', open && 'site-header__nav--open')}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              end
              className={({ isActive }) => cn('site-header__link', isActive && 'site-header__link--active')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
