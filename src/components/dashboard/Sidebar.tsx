import { useState } from 'react';
import {
  BookHeart,
  Bot,
  CalendarCheck,
  FileBarChart,
  LayoutDashboard,
  LogOut,
  Menu,
  MoonStar,
  Settings,
  Smile,
  X,
} from 'lucide-react';
import { Link, navigate, useRoute } from '@/router';
import { Logo } from '@/components/layout/Logo';
import { useAccountData, useWellNest, useAction } from '@/lib/store';
import { ErrorText } from './LiveWidgets';

const navItems = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Mood Tracker', to: '/dashboard/mood', icon: Smile },
  { label: 'Sleep Tracker', to: '/dashboard/sleep', icon: MoonStar },
  { label: 'Habit Tracker', to: '/dashboard/habits', icon: CalendarCheck },
  { label: 'Journal', to: '/dashboard/journal', icon: BookHeart },
  { label: 'Wellness Assistant', to: '/dashboard/assistant', icon: Bot },
  { label: 'Reports', to: '/dashboard/reports', icon: FileBarChart },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const { user } = useAccountData();
  const { logout } = useWellNest();
  const action = useAction();

  const content = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-6">
        <Logo light />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const active = path === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                active
                  ? 'bg-mint-400/15 text-mint-300'
                  : 'text-navy-100 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className={`h-5 w-5 ${active ? 'text-mint-300' : 'text-navy-200'}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-400 font-display text-sm font-bold text-navy-800">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-navy-200">WellNest member</p>
          </div>
          <button
            type="button"
            onClick={() => void action.run(async () => { await logout(); navigate('/'); })}
            disabled={action.busy}
            title="Log out"
            className="rounded-lg p-2 text-navy-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        <ErrorText message={action.error} />
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 bg-navy-800 lg:block">{content}</aside>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-white shadow-lift lg:hidden"
        aria-label="Open dashboard menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-900/60" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-navy-800 shadow-lift">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-2 text-navy-200 hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
