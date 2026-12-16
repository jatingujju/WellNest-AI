import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

export function PricingPage() {
  return <>
    <section className="bg-navy-800 py-16 text-white lg:py-24"><div className="mx-auto max-w-4xl px-5 text-center"><h1 className="text-4xl font-semibold sm:text-5xl">Start free with WellNest</h1><p className="mt-4 text-navy-100">The test release has no subscription fee. Hosted plans will be evaluated after testing.</p></div></section>
    <section className="mx-auto max-w-5xl px-4 py-16"><div className="grid gap-8 md:grid-cols-2">
      <Card className="p-8"><p className="text-sm font-semibold text-teal-600">Available now</p><h2 className="mt-2 font-display text-3xl font-semibold">Test release</h2><p className="mt-3 font-display text-4xl font-semibold">₹0</p><ul className="mt-6 space-y-3 text-sm text-ink-700">{['Email accounts','Mood and sleep trackers','Daily habits and journal','Personal dashboard','Weekly and monthly reports','Data export and deletion'].map(f=><li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-600"/>{f}</li>)}</ul><Button to="/signup" className="mt-8 w-full">Create account</Button></Card>
      <Card className="p-8"><p className="text-sm font-semibold text-ink-500">Planned</p><h2 className="mt-2 font-display text-3xl font-semibold">Hosted product</h2><p className="mt-3 font-display text-4xl font-semibold">TBD</p><p className="mt-6 text-sm text-ink-600">Future work may include notifications and paid plans. No payments are collected in this version.</p></Card>
    </div><div className="mt-12"><SectionHeading title="Personal wellness, at your own pace"/><WellnessDisclaimer className="mt-6"/></div></section>
  </>;
}
