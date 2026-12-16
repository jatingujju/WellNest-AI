import { ShieldCheck } from 'lucide-react';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

const sections=[
 {title:'Test accounts',body:'Use fictional wellness records during testing. The connected authentication service manages your sign-in. Sign out on shared devices.'},
 {title:'Stored records',body:'Your display name and entries are saved in the connected Supabase database. Access relies on database policies. Project administrators can access records. This app does not provide end-to-end encryption.'},
 {title:'Nest and your reports',body:'This version calculates reports in your browser. The optional built-in browser model receives only the question for topic selection. Nest does not save this chat to the database or read your journal text.'},
 {title:'Export and deletion',body:'Settings exports records to a JSON file or removes wellness records from the active database. Your login and profile remain. Contact the project owner for account deletion. Deleting records does not remove backups or downloaded copies.'}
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
            <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Privacy information</h1>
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
        <p className="mt-14 text-sm text-ink-400">Test release · December 2026.</p>
      </section>
    </>
  );
}
