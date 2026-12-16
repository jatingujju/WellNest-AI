import { useRoute } from '@/router';
import { useWellNest } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { PricingPage } from '@/pages/PricingPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ResetPage, ForgotPasswordPage, LoginPage, SignUpPage } from '@/pages/AuthPages';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { MoodTrackerPage } from '@/pages/dashboard/MoodTrackerPage';
import { SleepTrackerPage } from '@/pages/dashboard/SleepTrackerPage';
import { HabitTrackerPage } from '@/pages/dashboard/HabitTrackerPage';
import { JournalPage } from '@/pages/dashboard/JournalPage';
import { AssistantPage } from '@/pages/dashboard/AssistantPage';
import { ReportsPage } from '@/pages/dashboard/ReportsPage';
import { SettingsPage } from '@/pages/dashboard/SettingsPage';

export default function App() {
  const { path } = useRoute();
  const session = useWellNest();
  if (path.startsWith('/dashboard') && !session.data) {
    return <div className="flex min-h-screen items-center justify-center bg-warm p-6"><div className="max-w-lg rounded-3xl bg-white p-8 shadow-soft text-center">
      <h1 className="font-display text-2xl font-semibold text-navy-800">{session.loading ? 'Loading WellNest…' : session.error ? 'Connection unavailable' : 'Welcome to WellNest AI'}</h1>
      <p className="my-4 text-sm text-ink-600">{session.error || (session.loading ? 'Checking your session.' : 'Log in or create an account to access your personal dashboard.')}</p>
      {!session.loading && <div className="flex flex-wrap justify-center gap-3"><Button to="/login">Log in</Button><Button to="/signup" variant="secondary">Create account</Button>{session.error && <Button onClick={() => void session.refresh()}>Retry</Button>}</div>}
    </div></div>;
  }

  switch (path) {
    case '/':
      return (
        <SiteLayout>
          <HomePage />
        </SiteLayout>
      );
    case '/features':
      return (
        <SiteLayout>
          <FeaturesPage />
        </SiteLayout>
      );
    case '/how-it-works':
      return (
        <SiteLayout>
          <HowItWorksPage />
        </SiteLayout>
      );
    case '/pricing':
      return (
        <SiteLayout>
          <PricingPage />
        </SiteLayout>
      );
    case '/privacy':
      return (
        <SiteLayout>
          <PrivacyPage />
        </SiteLayout>
      );
    case '/signup':
      return <SignUpPage />;
    case '/login':
      return <LoginPage />;
    case '/reset-password': return <ResetPage />;
    case '/forgot-password':
      return <ForgotPasswordPage />;
    case '/dashboard':
      return <DashboardPage />;
    case '/dashboard/mood':
      return <MoodTrackerPage />;
    case '/dashboard/sleep':
      return <SleepTrackerPage />;
    case '/dashboard/habits':
      return <HabitTrackerPage />;
    case '/dashboard/journal':
      return <JournalPage />;
    case '/dashboard/assistant':
      return <AssistantPage />;
    case '/dashboard/reports':
      return <ReportsPage />;
    case '/dashboard/settings':
      return <SettingsPage />;
    default:
      return (
        <SiteLayout>
          <HomePage />
        </SiteLayout>
      );
  }
}
