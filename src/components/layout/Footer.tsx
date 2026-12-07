import { Heart, Mail } from 'lucide-react';
import { Link } from '@/router';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Dashboard Preview', to: '/dashboard' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign Up', to: '/signup' },
      { label: 'Login', to: '/login' },
      { label: 'Forgot Password', to: '/forgot-password' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Contact', to: 'mailto:hello@wellnestai.app' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-100">
              Your personal AI wellness companion. Track your days, discover your patterns, build
              healthier routines.
            </p>
            <a
              href="mailto:hello@wellnestai.app"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-mint-300 hover:text-mint-200"
            >
              <Mail className="h-4 w-4" /> hello@wellnestai.app
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-200">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-navy-100 transition-colors hover:text-mint-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-5 text-xs leading-relaxed text-navy-100">
          WellNest AI is a general wellness product, not a medical device or healthcare provider. It
          does not diagnose, treat, or cure any medical or mental health condition, and it does not
          replace advice from qualified professionals. All data shown in this preview is
          demonstration data only.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-navy-200">© {new Date().getFullYear()} WellNest AI. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 text-xs text-navy-200">
            Made with <Heart className="h-3.5 w-3.5 fill-mint-400 text-mint-400" /> for everyday
            wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
