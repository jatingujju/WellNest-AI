import type { ReactNode } from 'react';

export function StatCard({
  icon,
  label,
  value,
  detail,
  iconClass = 'bg-mint-100 text-teal-600',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail?: string;
  iconClass?: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}>
          {icon}
        </span>
        <p className="text-xs font-medium uppercase tracking-wider text-ink-400">{label}</p>
      </div>
      <p className="mt-4 font-display text-2xl font-semibold text-navy-800">{value}</p>
      {detail && <p className="mt-1 text-xs text-ink-500">{detail}</p>}
    </div>
  );
}
