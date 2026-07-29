import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, SETTINGS_ITEM } from './navConfig';

export function BottomNav() {
  return (
    <nav className="flex overflow-x-auto border-t border-neutral-200 bg-white px-1 py-1 md:hidden dark:border-neutral-800 dark:bg-neutral-900">
      {[...NAV_ITEMS, SETTINGS_ITEM].map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            `flex min-w-16 flex-1 flex-col items-center gap-0.5 rounded-lg px-1.5 py-2 text-[11px] font-medium transition-colors ${
              isActive ? 'text-accent' : 'text-neutral-400'
            }`
          }
        >
          <Icon size={19} />
          <span className="truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
