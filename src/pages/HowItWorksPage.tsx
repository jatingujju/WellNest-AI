import {
  ArrowRight,
  CalendarCheck,
  LineChart,
  Moon,
  Quote,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';

const steps = [
  {
    number: '1',
    icon: CalendarCheck,
    color: 'bg-mint-100 text-teal-600',
    title: 'Track your daily wellness',
    description:
      'Each day, WellNest AI invites you to a short check-in: how you feel, how you slept and which habits you kept. It takes about two minutes, and every entry makes your picture clearer.',
    chips: ['Mood check-in', 'Sleep log', 'Habit taps'],
  },
  {
    number: '2',
    icon: LineChart,
    color: 'bg-lavender-100 text-lavender-600',
    title: 'Discover your personal patterns',
    description:
      'As your entries build up, WellNest AI connects the dots. You might learn that late nights cost you two mood points the next day, or that your walking streak keeps your energy steady.',
    chips: ['Weekly trends', 'Mood and sleep links', 'Habit impact'],
  },
  {
    number: '3',
    icon: Sprout,
    color: 'bg-navy-50 text-navy-500',
    title: 'Build healthier everyday routines',
    description:
      'With your patterns in view, small changes become obvious — and easy. Gentle suggestions and encouraging streaks help you turn what you learned into routines that last.',
    chips: ['Gentle suggestions', 'Streaks that motivate', 'Reports to reflect on'],
  },
];

const dayInLife = [
  { time: '7:05 AM', icon: SunriseIcon, text: 'Morning check-in: “Good” mood, a note about a calm start.' },
  { time: '7:10 AM', icon: Sprout, text: 'Tapped off the morning walk — streak grows to 12 days.' },
  { time: '10:00 PM', icon: Moon, text: 'Evening wind-down: logged 7h 30m of sleep and journaled one line.' },
  { time: 'Sunday', icon: Sparkles, text: 'Weekly summary arrives: your best-rested week this month.' },
];

function SunriseIcon({ className }: { className?: string }) {
  return <Quote className={className} />;
}

export function HowItWorksPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A healthier you, in three simple steps"
            subtitle="No programs to follow and nothing to figure out. WellNest AI meets you where your day already is."
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-10">
          {steps.map((step, i) => (
            <Card
              key={step.number}
              className={`p-8 transition-all duration-300 hover:shadow-lift sm:p-10 ${
                i < steps.length - 1 ? 'mb-2' : ''
              }`}
            >
              <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
                <div className="flex flex-col items-center gap-4">
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-3xl font-display text-2xl font-semibold ${step.color}`}
                  >
                    {step.number}
                  </span>
                  {i < steps.length - 1 && (
                    <div className="hidden h-8 w-px bg-gradient-to-b from-mint-400 to-transparent sm:block" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <step.icon className="h-6 w-6 text-teal-600" />
                    <h2 className="text-2xl font-semibold text-navy-800">{step.title}</h2>
                  </div>
                  <p className="mt-4 leading-relaxed text-ink-600">{step.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {step.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-warm-100 px-3.5 py-1.5 text-xs font-medium text-navy-800"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="A day with WellNest"
            title="Two minutes, morning and night"
            subtitle="Here is what a typical day with WellNest AI looks like for one of our (demo) users."
          />
          <div className="mt-12 space-y-4">
            {dayInLife.map((moment, i) => (
              <Card key={i} className="flex items-center gap-5 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-teal-600">
                  <moment.icon className="h-5 w-5" />
                </span>
                <span className="w-20 shrink-0 text-sm font-semibold text-navy-800">{moment.time}</span>
                <p className="text-sm text-ink-600">{moment.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-semibold text-navy-800 sm:text-4xl">
          Tomorrow morning could be day one.
        </h2>
        <p className="mt-4 text-ink-600">
          Create your free account and make your first check-in in under two minutes.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button to="/signup" size="lg">
            Get Started Free <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/features" variant="secondary" size="lg">
            Explore Features
          </Button>
        </div>
      </section>
    </>
  );
}
