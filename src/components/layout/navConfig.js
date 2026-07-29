import { LayoutDashboard, Briefcase, User, Settings } from 'lucide-react';

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/lavoro', label: 'Lavoro', icon: Briefcase },
  { path: '/personale', label: 'Personale', icon: User },
];

export const SETTINGS_ITEM = { path: '/settings', label: 'Impostazioni', icon: Settings };
