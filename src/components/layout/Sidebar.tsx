import { Link, NavLink } from 'react-router-dom';
import { logo } from '@/assets/img';
import { ROUTES } from '@/utils/constants';
import { cn } from '@/utils/helpers';

interface SidebarProps {
  onLogout: () => void;
}

const LINKS = [
  { label: 'Overview', to: ROUTES.dashboard },
  { label: 'Website', to: ROUTES.home },
  { label: 'Contact support', to: ROUTES.contact },
];

/** Navigation for the signed-in area (the public site uses Header). */
export default function Sidebar({ onLogout }: SidebarProps) {
  return (
    <aside className="sidebar">
      <Link to={ROUTES.home} aria-label="Next Gen Agrivoltaics home" className="sidebar__brand">
        <img src={logo} alt="Next Gen Agrivoltaics" className="sidebar__logo" />
      </Link>
      <nav aria-label="Account" className="sidebar__nav">
        {LINKS.map((l) => (
          <NavLink
            key={l.label}
            to={l.to}
            end
            className={({ isActive }) => cn('sidebar__link', isActive && l.to === ROUTES.dashboard && 'sidebar__link--active')}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <button type="button" className="sidebar__link" onClick={onLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}
