import { ShieldCheck } from 'lucide-react';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

const sections = [
  {
    title: '1. Our approach to your privacy',
    body: 'WellNest AI is built on a simple principle: your wellness data belongs to you. Your mood check-ins, sleep logs, habits and journal entries are private to your account. We do not sell personal data, and we do not use your journal content for advertising.',
  },
  {
    title: '2. What we collect',
    body: 'We collect the information you enter into the app — your check-ins, logs, notes and journal entries — plus basic account details such as your email address. This preview contains demonstration data only and stores nothing about you.',
  },
  {
    title: '3. How your data is used',
    body: 'Your entries are used to show you your own trends and to power your AI wellness summaries. Your data is never used to make medical decisions, and it is never shared with third parties for marketing.',
  },
  {
    title: '4. AI and your data',
    body: 'The AI wellness assistant works from your own logged patterns to offer reflective, general wellness guidance. It is not a medical service, it does not diagnose conditions, and its suggestions are generated from your trends — not from a clinical rulebook.',
  },
  {
    title: '5. Your controls',
    body: 'You can view, export and delete your entries at any time from Settings. Deleting an entry removes it from your account and from your trends.',
  },
  {
    title: '6. Placeholder notice',
    body: 'This page is a privacy policy placeholder for the Phase 1 preview. The complete policy will be published before launch, and this section will be updated to reflect the final data practices.',
  },
];

export function PrivacyPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-400/15">
              <ShieldCheck className="h-7 w-7 text-mint-300" />
            </span>
            <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Privacy Policy</h1>
            <p className="mt-4 text-navy-100">
              How WellNest AI keeps your wellness information private.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <WellnessDisclaimer className="mb-10" />
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-xl font-semibold text-navy-800">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-600">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 text-sm text-ink-400">Last updated: December 2026 (preview draft).</p>
      </section>
    </>
  );
}
