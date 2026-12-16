import { useRoute } from '@/router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { path } = useRoute();

  return (
    <div key={path} className="flex min-h-screen flex-col animate-fade-in">
      <Navbar />
      <div className="bg-mint-50 px-4 py-3 text-center text-sm text-ink-700">Test release · Use fictional entries only. Public illustrations use sample data. Your dashboard uses your saved records.</div>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
