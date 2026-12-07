import { useState } from 'react';
import { MoonStar, Sparkles, Sunrise } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { Button } from '@/components/ui/Button';
import { demoSleepEntries, demoWeeklyTrend } from '@/data/mockData';

const qualityOptions = ['Excellent', 'Good', 'Fair', 'Poor'] as const;

export function SleepTrackerPage() {
  const [bedTime, setBedTime] = useState('22:30');
  const [wakeTime, setWakeTime] = useState('06:30');
  const [quality, setQuality] = useState<(typeof qualityOptions)[number]>('Good');
  const [saved, setSaved] = useState(false);

  const avgHours = demoSleepEntries.reduce((s, e) => s + e.hours, 0) / demoSleepEntries.length;
  const bestNight = demoSleepEntries.reduce((a, b) => (b.hours > a.hours ? b : a));

  return (
    <DashboardLayout
      title="Sleep Tracker"
      subtitle="Log your nights, understand your days. All entries shown are demonstration data."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-5">
          <WidgetCard title="Last night's sleep">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy-800">Bedtime</label>
                <input
                  type="time"
                  value={bedTime}
                  onChange={(e) => {
                    setBedTime(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy-800">Wake time</label>
                <input
                  type="time"
                  value={wakeTime}
                  onChange={(e) => {
                    setWakeTime(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-2.5 text-sm font-medium text-navy-800">How rested do you feel?</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {qualityOptions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setQuality(q);
                      setSaved(false);
                    }}
                    className={`rounded-2xl border-2 border-transparent bg-warm-100 px-3 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-200 hover:border-teal-300 ${
                      quality === q ? 'border-mint-400 bg-mint-50 shadow-soft' : ''
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <Button onClick={() => setSaved(true)}>
                {saved ? 'Sleep log saved' : 'Save sleep log'}
              </Button>
              {saved && <p className="text-sm font-medium text-teal-600">Sweet dreams tonight.</p>}
            </div>
          </WidgetCard>

          <WidgetCard title="This week's nights">
            <div className="flex h-40 items-end gap-2 sm:gap-3">
              {demoSleepEntries.map((s) => (
                <div key={s.id} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-ink-500">{s.hours}h</span>
                  <div
                    className={`w-full rounded-t-xl transition-all duration-300 ${
                      s.hours < 6 ? 'bg-lavender-300' : 'bg-gradient-to-t from-navy-500 to-navy-300'
                    }`}
                    style={{ height: `${(s.hours / 9) * 120}px` }}
                  />
                  <span className="text-[11px] font-medium text-ink-400">{s.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-warm-100 p-4">
                <p className="text-xs text-ink-400">7-day average</p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-800">
                  {avgHours.toFixed(1)}h
                </p>
              </div>
              <div className="rounded-2xl bg-warm-100 p-4">
                <p className="text-xs text-ink-400">Best night</p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-800">
                  {bestNight.hours}h · {bestNight.day}
                </p>
              </div>
              <div className="rounded-2xl bg-warm-100 p-4">
                <p className="text-xs text-ink-400">Nights under 6h</p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-800">
                  {demoSleepEntries.filter((s) => s.hours < 6).length} of 7
                </p>
              </div>
            </div>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Sleep score trend">
            <WeeklyChart data={demoWeeklyTrend} series={['sleep']} />
          </WidgetCard>

          <div className="rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-mint-300" /> Sleep insight
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-100">
              On nights you logged at least 7 hours, your next-day mood averaged “Good” or higher.
              Thursday's 5.9h night was followed by your lowest mood of the week.
            </p>
          </div>

          <WidgetCard title="Recent nights">
            <div className="space-y-2.5">
              {demoSleepEntries.slice(0, 4).map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl bg-warm-50 px-4 py-3">
                  <span className="flex items-center gap-2 text-sm font-medium text-navy-800">
                    {s.hours >= 7.5 ? (
                      <Sunrise className="h-4 w-4 text-teal-500" />
                    ) : (
                      <MoonStar className="h-4 w-4 text-navy-400" />
                    )}
                    {s.day}
                  </span>
                  <span className="text-xs text-ink-500">
                    {s.bedTime} → {s.wakeTime}
                  </span>
                  <span className="text-sm font-semibold text-navy-800">{s.hours}h</span>
                </div>
              ))}
            </div>
          </WidgetCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
