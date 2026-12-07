import { useRoute } from '@/router';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { PricingPage } from '@/pages/PricingPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ForgotPasswordPage, LoginPage, SignUpPage } from '@/pages/AuthPages';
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
