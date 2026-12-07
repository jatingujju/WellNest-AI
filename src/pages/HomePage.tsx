import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Heart,
  Moon,
  Smile,
  Sparkles,
  Sunrise,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { demoWeeklyTrend } from '@/data/mockData';

const moodDays = [
  { day: 'Mon', emoji: '🙂', label: 'Good' },
  { day: 'Tue', emoji: '😄', label: 'Great' },
  { day: 'Wed', emoji: '😐', label: 'Okay' },
  { day: 'Thu', emoji: '😞', label: 'Low' },
  { day: 'Fri', emoji: '🙂', label: 'Good' },
  { day: 'Sat', emoji: '😄', label: 'Great' },
  { day: 'Sun', emoji: '🙂', label: 'Good' },
];

const introFeatures = [
  {
    icon: Smile,
    title: 'Daily Mood Tracker',
    description: 'Check in with yourself in under a minute and watch your emotional patterns come into focus.',
    accent: 'bg-mint-100 text-teal-600',
  },
  {
    icon: Moon,
    title: 'Sleep Insights',
    description: 'Log your nights and see how rest shapes your energy, focus and mood the next day.',
    accent: 'bg-navy-50 text-navy-500',
  },
  {
    icon: Sparkles,
    title: 'AI Wellness Companion',
    description: 'Friendly, reflective guidance based on your own trends — never diagnoses, always yours.',
    accent: 'bg-lavender-100 text-lavender-600',
  },
];

const howItWorks = [
  {
    step: '01',
    title: 'Track your day',
    description: 'Log your mood, sleep and habits in a gentle daily check-in that takes less than two minutes.',
  },
  {
    step: '02',
    title: 'Spot your patterns',
    description: 'WellNest AI connects the dots between your rest, routines and how you actually feel.',
  },
  {
    step: '03',
    title: 'Grow gently',
    description: 'Get small, doable suggestions and build routines that stick — one day at a time.',
  },
];

const benefits = [
  { icon: TrendingUp, title: 'See your trends', text: 'Weekly views show how far you have come, not just how you feel today.' },
  { icon: Flame, title: 'Build momentum', text: 'Gentle streaks keep the habits you care about alive, without the guilt.' },
  { icon: BookOpen, title: 'Reflect with journaling', text: 'A private space to put your day into words, with thoughtful prompts.' },
  { icon: Bell, title: 'Stay on track', text: 'Soft reminders nudge you at the right moment, never at the wrong one.' },
  { icon: Heart, title: 'Keep it private', text: 'Your wellness data is yours. It stays private, always.' },
  { icon: Sunrise, title: 'Start small', text: 'Two minutes a day is enough. Consistency beats intensity.' },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    tagline: 'Everything you need to begin.',
    features: ['Daily mood tracking', 'Basic sleep tracking', 'Habit tracking', 'Private journal', 'Basic dashboard'],
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '$9',
    period: 'per month',
    tagline: 'For deeper insight and growth.',
    features: [
      'Everything in Free',
      'Advanced wellness insights',
      'Extended historical analytics',
      'Downloadable reports',
      'Additional AI wellness summaries',
    ],
    highlighted: true,
  },
];

const faqs = [
  {
    q: 'Is WellNest AI a medical or therapy app?',
    a: 'No. WellNest AI is a general wellness companion. It helps you understand your everyday patterns and build healthier routines. It does not diagnose, treat, or cure any condition, and it is not a substitute for professional care.',
  },
  {
    q: 'What does the AI actually do?',
    a: 'It looks at the moods, sleep and habits you log and reflects your own trends back to you — for example, how your energy shifts after a well-rested week. It offers encouragement and gentle suggestions, never medical advice.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Your journal and check-ins are private to you. We believe wellness data belongs to the person who created it, and you stay in control of it.',
  },
  {
    q: 'How much time does it take each day?',
    a: 'Most people spend about two minutes. A quick mood check-in, a sleep log and a tap on your habits. That is genuinely all it takes.',
  },
  {
    q: 'Do I need the Premium plan?',
    a: 'Not at all. The Free plan covers daily tracking and your basic dashboard. Premium adds deeper insights, longer history and richer AI summaries whenever you are ready for them.',
  },
];

function DashboardPreview() {
  const maxHours = 9;

  return (
    <div className="overflow-hidden rounded-4xl border border-navy-800/10 bg-white shadow-lift">
      <div className="flex items-center gap-2 border-b border-navy-800/5 bg-warm-100 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-error/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
        <span className="ml-3 rounded-md bg-navy-800/5 px-3 py-1 text-xs text-ink-500">
          wellnest.ai/dashboard
        </span>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
        <div className="sm:col-span-2">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                  This week
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-800">
                  Your wellness at a glance
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-teal-700">
                <TrendingUp className="h-3.5 w-3.5" /> Trending up
              </span>
            </div>

            <div className="mt-6 flex h-36 items-end gap-3">
              {demoWeeklyTrend.map((d) => (
                <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div
                      className="w-2.5 rounded-full bg-mint-400 transition-all"
                      style={{ height: `${d.mood * 20}%` }}
                    />
                    <div
                      className="w-2.5 rounded-full bg-lavender-300 transition-all"
                      style={{ height: `${d.sleep}%` }}
                    />
                    <div
                      className="w-2.5 rounded-full bg-navy-200 transition-all"
                      style={{ height: `${d.habits}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-ink-400">{d.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-5">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50">
                <Moon className="h-5 w-5 text-navy-500" />
              </span>
              <div>
                <p className="text-xs text-ink-400">Last night</p>
                <p className="font-display text-xl font-semibold text-navy-800">7h 30m</p>
              </div>
            </div>
            <div className="mt-4 flex items-end gap-1.5" style={{ height: 48 }}>
              {demoWeeklyTrend.map((d) => (
                <div
                  key={d.label}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-navy-200 to-navy-100"
                  style={{ height: `${(d.sleep / 100) * maxHours * 12}%` }}
                />
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100">
                <CalendarCheck className="h-5 w-5 text-teal-600" />
              </span>
              <div>
                <p className="text-xs text-ink-400">Habits today</p>
                <p className="font-display text-xl font-semibold text-navy-800">3 of 5 done</p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-warm-200">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-mint-400 to-teal-500" />
            </div>
          </Card>
        </div>

        <Card className="p-5 sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Daily mood</p>
          <div className="mt-4 flex justify-between">
            {moodDays.map((m) => (
              <div key={m.day} className="flex flex-col items-center gap-1.5">
                <span className="text-xl" title={m.label}>{m.emoji}</span>
                <span className="text-[11px] font-medium text-ink-400">{m.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-navy-800 to-teal-700 p-5 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-mint-300" />
            <p className="text-xs font-semibold uppercase tracking-wider text-mint-200">
              AI companion
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-100">
            “Your walks are lifting your week — your mood averages higher on walking mornings.”
          </p>
        </Card>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-800">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(700px 380px at 15% 10%, rgba(111,224,193,0.18), transparent 60%), radial-gradient(600px 400px at 90% 85%, rgba(232,221,245,0.12), transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-mint-200 animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" /> Your Personal AI Wellness Companion
            </span>
            <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl lg:text-6xl animate-fade-up">
              Build a Healthier You, <span className="text-gradient-mint">One Day at a Time.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-100 animate-fade-up">
              Understand your daily wellness patterns, develop healthier habits and make time for
              yourself with your personal AI wellness companion.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up">
              <Button to="/signup" variant="secondary" size="lg">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/features" variant="ghost" size="lg">
                Explore Features
              </Button>
            </div>
          </div>

          <div className="relative mx-auto mt-16 max-w-4xl animate-fade-up">
            <div
              className="pointer-events-none absolute -inset-8 rounded-5xl opacity-40 blur-2xl"
              aria-hidden="true"
              style={{ background: 'linear-gradient(120deg, rgba(111,224,193,0.35), rgba(232,221,245,0.25))' }}
            />
            <div className="relative">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Welcome to WellNest AI"
              title="Wellness that fits into your everyday life"
              subtitle="Most wellness tools ask you to change everything at once. WellNest AI starts smaller — with your real day. A two-minute check-in helps you understand how sleep, habits and mood shape each other, and a thoughtful AI companion reflects your patterns back with warmth, not judgement."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {['Private by design', 'Two minutes a day', 'Backed by your own data'].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy-800 shadow-soft"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-500" /> {chip}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {introFeatures.map((f) => (
              <Card
                key={f.title}
                className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${f.accent}`}>
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-800">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="How it works"
            title="Three small steps. One healthier routine."
            subtitle="No dashboards to learn, no programs to follow. Just a gentle loop of tracking, understanding and improving."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative">
                <Card className="h-full p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="font-display text-4xl font-semibold text-mint-400">{step.step}</span>
                  <h3 className="mt-4 text-lg font-semibold text-navy-800">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{step.description}</p>
                </Card>
                {i < howItWorks.length - 1 && (
                  <ArrowRight
                    className="absolute -right-6 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-ink-300 md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/how-it-works" size="lg">
              See the full journey <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Why track daily?"
          title="The benefits of a daily wellness practice"
          subtitle="Small, consistent check-ins add up to real understanding of what helps you feel your best."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Card
              key={b.title}
              className="flex items-start gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <b.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy-800">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{b.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-warm to-mint-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Pricing"
            title="Start free. Upgrade when you are ready."
            subtitle="Every plan begins with a gentle daily practice. Premium simply adds more depth when you want it."
          />
          <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative p-8 ${
                  plan.highlighted ? 'ring-2 ring-mint-400' : ''
                } transition-all duration-300 hover:-translate-y-1 hover:shadow-lift`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-mint-400 px-4 py-1 text-xs font-bold text-navy-800">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-navy-800">{plan.name}</h3>
                <p className="mt-1 text-sm text-ink-500">{plan.tagline}</p>
                <p className="mt-6">
                  <span className="font-display text-4xl font-semibold text-navy-800">{plan.price}</span>{' '}
                  <span className="text-sm text-ink-500">/ {plan.period}</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-ink-600">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          plan.highlighted ? 'text-teal-600' : 'text-ink-400'
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    to="/signup"
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {plan.highlighted ? 'Try Premium' : 'Start Free'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-ink-500">
            Prices are placeholders for this preview — no payment is collected.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-3xl bg-white shadow-soft open:shadow-lift transition-shadow"
            >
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
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-navy-800 px-6 py-16 text-center sm:px-12 lg:py-20">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(600px 300px at 80% 0%, rgba(111,224,193,0.2), transparent 60%)',
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
              Your healthier routine starts with today.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-navy-100">
              Join WellNest AI free and make your first check-in in under two minutes.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button to="/signup" variant="secondary" size="lg">
                Get Started Free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/pricing" variant="ghost" size="lg">
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
