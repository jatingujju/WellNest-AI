import {
  BookHeart,
  Bot,
  ChartPie,
  MoonStar,
  Sparkles,
  Smile,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { WellnessDisclaimer } from '@/components/ui/WellnessDisclaimer';

interface Feature {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  preview: React.ReactNode;
}

const moodPreview = (
  <div className="flex justify-between gap-2">
    {[
      { day: 'Mon', emoji: '🙂' },
      { day: 'Tue', emoji: '😄' },
      { day: 'Wed', emoji: '😐' },
      { day: 'Thu', emoji: '😞' },
      { day: 'Fri', emoji: '🙂' },
      { day: 'Sat', emoji: '😄' },
      { day: 'Sun', emoji: '🙂' },
    ].map((m, i) => (
      <div key={m.day} className="flex flex-col items-center gap-2">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-2xl text-xl ${
            i === 3 ? 'bg-lavender-100' : 'bg-mint-50'
          }`}
        >
          {m.emoji}
        </span>
        <span className="text-[11px] font-medium text-ink-400">{m.day}</span>
      </div>
    ))}
  </div>
);

const sleepPreview = (
  <div>
    <div className="flex items-end justify-between">
      <div>
        <p className="text-xs text-ink-400">Average this week</p>
        <p className="font-display text-2xl font-semibold text-navy-800">7h 24m</p>
      </div>
      <span className="rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-teal-700">
        82% sleep score
      </span>
    </div>
    <div className="mt-5 flex h-24 items-end gap-2">
      {[7.5, 6.8, 8.1, 7.2, 5.9, 7.8, 8.4].map((h, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
          <div
            className={`w-full rounded-t-lg ${h < 6 ? 'bg-lavender-300' : 'bg-gradient-to-t from-navy-500 to-navy-300'}`}
            style={{ height: `${(h / 9) * 96}px` }}
          />
          <span className="text-[11px] text-ink-400">{h}h</span>
        </div>
      ))}
    </div>
  </div>
);

const habitPreview = (
  <div className="space-y-4">
    {[
      { name: 'Morning walk', emoji: '🚶', pct: 100, streak: 12 },
      { name: 'Drink 8 glasses of water', emoji: '💧', pct: 80, streak: 5 },
      { name: 'Read 20 minutes', emoji: '📚', pct: 60, streak: 8 },
    ].map((h) => (
      <div key={h.name} className="flex items-center gap-3">
        <span className="text-lg">{h.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-navy-800">{h.name}</span>
            <span className="text-xs text-ink-400">{h.streak} day streak</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-warm-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-mint-400 to-teal-500"
              style={{ width: `${h.pct}%` }}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const journalPreview = (
  <div className="space-y-3">
    <div className="rounded-2xl bg-lavender-50 p-4">
      <p className="text-xs font-medium text-lavender-600">Today's prompt</p>
      <p className="mt-1 text-sm font-medium text-navy-800">What gave you energy today?</p>
    </div>
    <div className="rounded-2xl border border-navy-800/10 p-4">
      <p className="text-sm text-ink-600">
        “Woke up before my alarm and had coffee on the balcony. Small thing, but I felt steadier
        all morning…”
      </p>
      <p className="mt-2 text-xs text-ink-400">Today, 8:12 AM · Good</p>
    </div>
  </div>
);

const aiPreview = (
  <div className="space-y-3">
    <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-navy-800 px-4 py-2.5 text-sm text-white">
      I keep forgetting to stretch at night.
    </div>
    <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-mint-50 px-4 py-2.5 text-sm leading-relaxed text-ink-700">
      You stretched 3 of the last 7 nights, and on those nights your sleep quality was rated
      higher. Would a reminder right after your evening journal help it stick?
    </div>
    <p className="text-[11px] text-ink-400">
      Reflective guidance from your own patterns — never a diagnosis.
    </p>
  </div>
);

const reportPreview = (
  <div className="grid grid-cols-2 gap-3">
    {[
      { label: 'Mood trend', value: '+12%' },
      { label: 'Avg. sleep', value: '7h 24m' },
      { label: 'Best habit', value: 'Walking' },
      { label: 'Journal entries', value: '18' },
    ].map((s) => (
      <div key={s.label} className="rounded-2xl bg-warm-100 p-4">
        <p className="text-xs text-ink-400">{s.label}</p>
        <p className="mt-1 font-display text-lg font-semibold text-navy-800">{s.value}</p>
      </div>
    ))}
  </div>
);

const features: Feature[] = [
  {
    id: 'mood',
    icon: Smile,
    eyebrow: 'Feature 01',
    title: 'Daily Mood Tracker',
    description:
      'A one-tap check-in that captures how your day actually felt. Over time, WellNest AI turns those moments into a map of your emotional rhythm — what lifts you, what drains you, and what to protect.',
    bullets: ['Quick emoji check-ins', 'Optional notes for context', 'Weekly and monthly mood views'],
    preview: moodPreview,
  },
  {
    id: 'sleep',
    icon: MoonStar,
    eyebrow: 'Feature 02',
    title: 'Sleep Tracker',
    description:
      'Log your bedtime, wake time and how rested you feel. WellNest AI connects your nights to your days, so you can see the real effect of rest on your energy and mood.',
    bullets: ['Bedtime and wake time logging', 'Simple sleep quality ratings', 'Rest vs. mood correlations'],
    preview: sleepPreview,
  },
  {
    id: 'habits',
    icon: CheckCircle2,
    eyebrow: 'Feature 03',
    title: 'Habit Tracker',
    description:
      'Choose a few habits that matter to you and watch gentle streaks grow. No guilt mechanics — just steady, visible progress that makes the healthy choice the easy one.',
    bullets: ['Flexible daily habits', 'Encouraging streaks', 'Weekly completion progress'],
    preview: habitPreview,
  },
  {
    id: 'journal',
    icon: BookHeart,
    eyebrow: 'Feature 04',
    title: 'Private Journal',
    description:
      'A quiet space to put your day into words. Reflective prompts make it easy to start, and everything you write stays private — a journal that is yours alone.',
    bullets: ['Thoughtful daily prompts', 'Private by default', 'Revisit past entries anytime'],
    preview: journalPreview,
  },
  {
    id: 'ai',
    icon: Bot,
    eyebrow: 'Feature 05',
    title: 'AI Wellness Assistant',
    description:
      'A warm, reflective companion that reads your own trends and offers gentle suggestions. It never diagnoses, never prescribes — it simply helps you notice what your data is telling you.',
    bullets: ['Conversational check-ins', 'Pattern-based suggestions', 'Clear wellness boundaries'],
    preview: aiPreview,
  },
  {
    id: 'reports',
    icon: ChartPie,
    eyebrow: 'Feature 06',
    title: 'Personal Wellness Reports',
    description:
      'Weekly and monthly summaries of your mood, sleep, habits and journaling — a friendly snapshot of your progress you can review, reflect on, and share with yourself.',
    bullets: ['Weekly insight summaries', 'Monthly trend reports', 'Downloadable on Premium'],
    preview: reportPreview,
  },
];

export function FeaturesPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Features"
            title="Everything you need for everyday wellness"
            subtitle="Six gentle tools that work together — tracking, understanding and building, one day at a time."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:space-y-28 lg:py-24">
        {features.map((f, i) => (
          <div
            key={f.id}
            id={f.id}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-teal-600">
                <f.icon className="h-6 w-6" />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-teal-500">
                {f.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-navy-800">{f.title}</h2>
              <p className="mt-4 leading-relaxed text-ink-600">{f.description}</p>
              <ul className="mt-6 space-y-2.5">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-navy-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <Card className="p-6 transition-all duration-300 hover:shadow-lift sm:p-8">
              {f.preview}
            </Card>
          </div>
        ))}
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <WellnessDisclaimer className="mb-12" />
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-navy-800">
              Ready to meet your wellness patterns?
            </h2>
            <p className="mt-4 text-ink-600">
              Start free with the full daily tracking toolkit. No credit card needed.
            </p>
            <div className="mt-8 flex justify-center">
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
