import { Link } from '@/router';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-800">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <path
            d="M32 48c-1 0-12-7.6-12-16.4 0-4.6 3.6-7.6 7.4-7.6 2 0 3.7.9 4.6 2.3.9-1.4 2.6-2.3 4.6-2.3 3.8 0 7.4 3 7.4 7.6C44 40.4 33 48 32 48z"
            fill="#6FE0C1"
          />
          <circle cx="40" cy="20" r="5" fill="#E8DDF5" />
        </svg>
      </span>
      <span className={`font-display text-lg font-semibold ${light ? 'text-white' : 'text-navy-800'}`}>
        WellNest<span className="text-mint-500"> AI</span>
      </span>
    </Link>
  );
}
