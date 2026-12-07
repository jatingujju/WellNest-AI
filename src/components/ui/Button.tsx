import type { ReactNode } from 'react';
import { Link } from '@/router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-navy-800 text-white hover:bg-navy-700 shadow-soft hover:shadow-lift focus-visible:ring-mint-400',
  secondary:
    'bg-mint-400 text-navy-800 hover:bg-mint-300 shadow-soft hover:shadow-lift focus-visible:ring-navy-800',
  ghost:
    'bg-white/10 text-white border border-white/25 hover:bg-white/20 focus-visible:ring-white/60',
  danger: 'bg-error text-white hover:brightness-95 focus-visible:ring-error/50',
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  to,
  onClick,
  type = 'button',
  size = 'md',
  className = '',
  disabled = false,
}: ButtonProps) {
  const sizeClass = size === 'sm' ? 'px-4 py-2 text-sm' : size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-5 py-2.5 text-sm';
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${sizeClass} ${variantClasses[variant]}`;

  if (to) {
    return (
      <Link to={to} className={`${base} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
