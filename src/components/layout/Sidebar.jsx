import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, SETTINGS_ITEM } from './navConfig';

function NavItem({ path, label, icon: Icon }) {
  return (
    <NavLink
      to={path}
      end={path === '/'}
      className={({ isActive }) =>
        `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100'
            : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-200'
        }`
      }
    >
      <Icon size={17} />
      {label}
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-neutral-200 px-3 py-6 md:flex md:flex-col dark:border-neutral-800">
      <div className="mb-6 px-2 text-base font-semibold text-neutral-900 dark:text-neutral-100">Produttività</div>
      <nav className="flex flex-1 flex-col gap-0.5">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.path} {...item} />
        ))}
      </nav>
      <NavItem {...SETTINGS_ITEM} />
    </aside>
  );
}
