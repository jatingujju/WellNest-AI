import { useRoute } from '@/router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { path } = useRoute();

  return (
    <div key={path} className="flex min-h-screen flex-col animate-fade-in">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
