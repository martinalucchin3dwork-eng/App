import { NavLink, Outlet } from 'react-router-dom';

const TABS = [
  { path: '/personale', label: 'Panoramica', end: true },
  { path: '/personale/corpo', label: 'Corpo Sano' },
  { path: '/personale/mente-anima', label: 'Mente Sana' },
];

export function PersonaleLayout() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
        {TABS.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            end={tab.end}
            className={({ isActive }) =>
              `-mb-px border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-accent text-neutral-900 dark:text-neutral-100'
                  : 'border-transparent text-neutral-400 hover:text-neutral-600'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  );
}
