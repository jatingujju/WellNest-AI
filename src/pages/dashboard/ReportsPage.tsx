import { useState } from 'react';
import { Download, FileBarChart, Lock, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { Button } from '@/components/ui/Button';
import { demoWeeklyTrend, demoMoodEntries, demoSleepEntries, demoHabits } from '@/data/mockData';

const weeklyHighlights = [
  {
    label: 'Mood',
    value: '4.1 / 5',
    detail: 'Up 12% vs. last week, lifted by morning walks.',
  },
  {
    label: 'Sleep',
    value: '7h 24m avg',
    detail: 'Six of seven nights at 6.8h or more.',
  },
  {
    label: 'Habits',
    value: '80% completion',
    detail: 'Walking is at a 12-day streak — your best yet.',
  },
  {
    label: 'Journal',
    value: '6 entries',
    detail: 'Calm showed up twice as often on outdoor weeks.',
  },
];

const monthlyTrend = demoWeeklyTrend.map((d) => ({
  ...d,
  mood: Math.min(5, d.mood + (d.label === 'Thu' ? 1 : 0)),
}));

export function ReportsPage() {
  const [range, setRange] = useState<'week' | 'month'>('week');
  const data = range === 'week' ? demoWeeklyTrend : monthlyTrend;

  return (
    <DashboardLayout
      title="Wellness Reports"
      subtitle="Summaries of your mood, sleep, habits and journaling. Demonstration data only."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-5">
          <WidgetCard
            title="Your wellness summary"
            action={
              <div className="flex rounded-full bg-warm-100 p-1">
                {(['week', 'month'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all duration-200 ${
                      range === r ? 'bg-white text-navy-800 shadow-soft' : 'text-ink-500'
                    }`}
                  >
                    {r === 'week' ? 'This week' : 'This month'}
                  </button>
                ))}
              </div>
            }
          >
            <WeeklyChart data={data} series={['mood', 'sleep', 'habits']} />
          </WidgetCard>

          <WidgetCard title="Highlights">
            <div className="grid gap-4 sm:grid-cols-2">
              {weeklyHighlights.map((h) => (
                <div key={h.label} className="rounded-2xl bg-warm-100 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                    {h.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-navy-800">{h.value}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{h.detail}</p>
                </div>
              ))}
            </div>
          </WidgetCard>

          <WidgetCard title="AI summary of your week">
            <p className="rounded-2xl bg-mint-50 p-5 text-sm leading-relaxed text-ink-700">
              This was one of your steadiest weeks. Your mood rose steadily, and your best days
              followed nights of 7 hours or more of sleep. Thursday was the exception — a short
              night was followed by your lowest mood day. Your morning walk streak kept your energy
              up, and your journal entries suggest outdoor time is becoming a reliable anchor for
              your week.
            </p>
            <p className="mt-3 text-xs text-ink-400">
              Generated from your demonstration data. General wellness reflection, never a
              diagnosis.
            </p>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Downloadable reports">
            <p className="text-sm text-ink-500">
              Premium members can download their weekly and monthly summaries.
            </p>
            <div className="mt-4 space-y-3">
              {['Wellness summary — week 49', 'Sleep log — December', 'Habit report — December'].map(
                (r) => (
                  <div
                    key={r}
                    className="flex items-center gap-3 rounded-2xl bg-warm-100 p-4"
                  >
                    <FileBarChart className="h-5 w-5 shrink-0 text-navy-400" />
                    <span className="flex-1 truncate text-sm font-medium text-ink-600">{r}</span>
                    <span
                      title="Premium feature"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-lavender-100"
                    >
                      <Lock className="h-3.5 w-3.5 text-lavender-600" />
                    </span>
                  </div>
                )
              )}
            </div>
            <div className="mt-5">
              <Button to="/pricing" variant="secondary" className="w-full">
                <Download className="h-4 w-4" /> Unlock with Premium
              </Button>
            </div>
          </WidgetCard>

          <WidgetCard title="Data at a glance">
            <dl className="space-y-3 text-sm">
              {[
                ['Mood check-ins', `${demoMoodEntries.length} this week`],
                ['Sleep logs', `${demoSleepEntries.length} this week`],
                ['Active habits', `${demoHabits.length} tracked`],
                ['Journal entries', '18 this month'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <dt className="text-ink-500">{k}</dt>
                  <dd className="font-semibold text-navy-800">{v}</dd>
                </div>
              ))}
            </dl>
          </WidgetCard>

          <div className="rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-mint-300" /> Keep reflecting
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-100">
              Reports are most useful when you read them with curiosity, not judgement. Trends,
              not single days, tell your story.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
