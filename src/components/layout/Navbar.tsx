import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRoute } from '@/router';
import { Button } from '@/components/ui/Button';
import { Logo } from './Logo';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { path } = useRoute();

  return (
    <header className="sticky top-0 z-50 border-b border-navy-800/5 bg-warm/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = path === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active ? 'bg-navy-800/5 text-navy-800' : 'text-ink-600 hover:bg-navy-800/5 hover:text-navy-800'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="text-sm font-semibold text-navy-800 hover:text-teal-600">
            Login
          </Link>
          <Button to="/signup" size="sm">
            Get Started Free
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-navy-800 hover:bg-navy-800/5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy-800/5 bg-warm px-4 pb-6 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-xl px-4 py-3 text-sm font-medium text-ink-700 hover:bg-navy-800/5"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-navy-800/5 pt-4">
              <Button to="/login" variant="secondary" onClick={() => setOpen(false)}>
                Login
              </Button>
              <Button to="/signup" onClick={() => setOpen(false)}>
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
