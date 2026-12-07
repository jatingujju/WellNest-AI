import { Sidebar } from './Sidebar';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

export function DashboardLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="min-h-screen bg-warm">
      <Sidebar />
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-navy-800/5 bg-warm/90 backdrop-blur-md">
          <div className="px-5 py-5 sm:px-8">
            <h1 className="font-display text-xl font-semibold text-navy-800 sm:text-2xl">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
          </div>
        </header>
        <main className="px-5 pb-24 pt-6 sm:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
          <div className="mx-auto mt-10 max-w-6xl">
            <WellnessDisclaimer>
              <span className="font-semibold text-navy-800">Demo data:</span> everything shown in this
              dashboard is sample demonstration data. WellNest AI is a general wellness tool, not a
              medical service — it does not diagnose conditions or replace advice from qualified
              healthcare professionals.
            </WellnessDisclaimer>
          </div>
        </main>
      </div>
    </div>
  );
}
