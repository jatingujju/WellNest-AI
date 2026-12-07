import { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { Button } from '@/components/ui/Button';
import { demoMoodEntries, demoWeeklyTrend } from '@/data/mockData';

const moodOptions = [
  { label: 'Great', score: 5, emoji: '😄', color: 'hover:border-mint-400 hover:bg-mint-50' },
  { label: 'Good', score: 4, emoji: '🙂', color: 'hover:border-mint-400 hover:bg-mint-50' },
  { label: 'Okay', score: 3, emoji: '😐', color: 'hover:border-lavender-300 hover:bg-lavender-50' },
  { label: 'Low', score: 2, emoji: '😞', color: 'hover:border-lavender-300 hover:bg-lavender-50' },
];

const factors = ['Work stress', 'Slept well', 'Exercised', 'Time with family', 'Time outdoors', 'Skipped meals'];

export function MoodTrackerPage() {
  const [selected, setSelected] = useState<string | null>('Good');
  const [note, setNote] = useState('Morning walk helped me start the day focused.');
  const [picked, setPicked] = useState<string[]>(['Slept well', 'Time outdoors']);
  const [saved, setSaved] = useState(false);

  const toggleFactor = (f: string) => {
    setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  };

  return (
    <DashboardLayout
      title="Mood Tracker"
      subtitle="A daily check-in with yourself. All entries shown are demonstration data."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WidgetCard title="How are you feeling today?">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {moodOptions.map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => {
                    setSelected(m.label);
                    setSaved(false);
                  }}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 border-transparent bg-warm-100 px-4 py-5 transition-all duration-200 ${m.color} ${
                    selected === m.label ? 'border-mint-400 bg-mint-50 shadow-soft' : ''
                  }`}
                >
                  <span className="text-3xl">{m.emoji}</span>
                  <span className="text-sm font-semibold text-navy-800">{m.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-6">
              <label className="mb-1.5 block text-sm font-medium text-navy-800">
                What shaped your mood today? <span className="font-normal text-ink-400">(optional)</span>
              </label>
              <textarea
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setSaved(false);
                }}
                rows={3}
                placeholder="A sentence or two is plenty…"
                className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            <div className="mt-5">
              <p className="mb-2.5 text-sm font-medium text-navy-800">Any influencing factors?</p>
              <div className="flex flex-wrap gap-2">
                {factors.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleFactor(f)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      picked.includes(f)
                        ? 'bg-navy-800 text-white'
                        : 'bg-warm-100 text-ink-600 hover:bg-warm-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <Button onClick={() => setSaved(true)}>
                {saved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Check-in saved
                  </>
                ) : (
                  'Save check-in'
                )}
              </Button>
              {saved && (
                <p className="text-sm font-medium text-teal-600">Nice work — see you tomorrow.</p>
              )}
            </div>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Mood trend">
            <WeeklyChart data={demoWeeklyTrend} series={['mood']} />
          </WidgetCard>
          <div className="rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-mint-300" /> Pattern noticed
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-100">
              Your mood averages a full point higher on days you log “Slept well”. Protecting your
              evenings may be protecting your mornings too.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <WidgetCard title="Recent check-ins">
          <div className="space-y-3">
            {demoMoodEntries.map((m) => (
              <div
                key={m.id}
                className="flex items-start gap-4 rounded-2xl border border-navy-800/5 bg-warm-50 p-4"
              >
                <span className="text-2xl">{m.emoji}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold text-navy-800">{m.mood}</p>
                    <p className="text-xs text-ink-400">{m.day}</p>
                  </div>
                  <p className="mt-1 text-sm text-ink-600">{m.note}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-ink-400">{m.moodScore}/5</span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>
    </DashboardLayout>
  );
}
