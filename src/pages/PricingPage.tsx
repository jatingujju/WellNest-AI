import { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

const plans = [
  {
    name: 'Free',
    tagline: 'Everything you need to begin your practice.',
    cta: 'Start Free',
    highlighted: false,
    features: [
      { label: 'Daily mood tracking', included: true },
      { label: 'Basic sleep tracking', included: true },
      { label: 'Habit tracking', included: true },
      { label: 'Private journal', included: true },
      { label: 'Basic dashboard', included: true },
      { label: 'Advanced wellness insights', included: false },
      { label: 'Extended historical analytics', included: false },
      { label: 'Downloadable reports', included: false },
      { label: 'Additional AI wellness summaries', included: false },
    ],
  },
  {
    name: 'Premium',
    tagline: 'Deeper insight for when you want to grow further.',
    cta: 'Try Premium',
    highlighted: true,
    features: [
      { label: 'Everything in Free', included: true },
      { label: 'Daily mood tracking', included: true },
      { label: 'Basic & advanced sleep tracking', included: true },
      { label: 'Habit tracking', included: true },
      { label: 'Private journal', included: true },
      { label: 'Advanced wellness insights', included: true },
      { label: 'Extended historical analytics', included: true },
      { label: 'Downloadable reports', included: true },
      { label: 'Additional AI wellness summaries', included: true },
    ],
  },
];

const faqs = [
  {
    q: 'Are these the real prices?',
    a: 'No — the prices shown are placeholders while the product is in preview. No payment is collected, and nothing is locked in.',
  },
  {
    q: 'Can I start on Free and upgrade later?',
    a: 'Yes, absolutely. The Free plan is a complete daily wellness toolkit on its own. You can move to Premium whenever you want deeper insights and longer history.',
  },
  {
    q: 'What happens to my data if I downgrade?',
    a: 'Your entries stay yours. On the Free plan you keep daily tracking, and your history remains private to you.',
  },
  {
    q: 'Do I need a credit card to sign up?',
    a: 'No. You can create a free account with just an email address and start tracking right away.',
  },
];

export function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans for a daily practice"
            subtitle="Start free forever, or go Premium for deeper insights. No credit card required to begin."
          />

          <div className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-navy-200'}`}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              onClick={() => setAnnual(!annual)}
              className={`relative h-7 w-14 rounded-full transition-colors duration-200 ${
                annual ? 'bg-mint-400' : 'bg-white/20'
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-200 ${
                  annual ? 'left-8' : 'left-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-navy-200'}`}>
              Annual <span className="ml-1 rounded-full bg-mint-400/20 px-2 py-0.5 text-xs text-mint-300">2 months free</span>
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 md:grid-cols-2">
          {plans.map((plan) => {
            const displayPrice = plan.name === 'Free' ? '$0' : annual ? '$90' : '$9';
            const periodLabel = plan.name === 'Free' ? 'forever' : annual ? 'per year' : 'per month';

            return (
              <Card
                key={plan.name}
                className={`relative flex flex-col p-8 transition-all duration-300 hover:shadow-lift sm:p-10 ${
                  plan.highlighted ? 'ring-2 ring-mint-400' : ''
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint-400 px-4 py-1 text-xs font-bold text-navy-800">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold text-navy-800">{plan.name}</h2>
                <p className="mt-1.5 text-sm text-ink-500">{plan.tagline}</p>
                <p className="mt-6">
                  <span className="font-display text-5xl font-semibold text-navy-800">{displayPrice}</span>{' '}
                  <span className="text-sm text-ink-500">/ {periodLabel}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li
                      key={f.label}
                      className={`flex items-center gap-3 text-sm ${f.included ? 'text-ink-700' : 'text-ink-300'}`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          f.included ? 'bg-mint-100 text-teal-700' : 'bg-warm-200 text-ink-300'
                        }`}
                      >
                        {f.included ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                      </span>
                      {f.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Button
                    to="/signup"
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta} <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-ink-500">
          Prices are placeholders for this preview — no payment is collected and no payment gateway is
          connected yet.
        </p>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing FAQ" title="Before you choose" />
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-3xl bg-warm-100 open:bg-white open:shadow-soft transition-all">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-5 font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint-100 text-teal-700 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed text-ink-600">{faq.a}</p>
              </details>
            ))}
          </div>
          <WellnessDisclaimer className="mt-12" />
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold text-navy-800">
              Not sure yet? Start free.
            </h3>
            <div className="mt-6 flex justify-center">
              <Button to="/signup" size="lg">
                Get Started Free <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
