import type { ReactNode } from 'react';

export function WidgetCard({
  title,
  action,
  children,
  className = '',
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl bg-white p-6 shadow-soft ${className}`}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-display text-base font-semibold text-navy-800">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}
