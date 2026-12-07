import { useState } from 'react';
import { Check, Flame, Plus, Target } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { demoHabits as initialHabits, type Habit } from '@/data/mockData';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function HabitTrackerPage() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [newHabit, setNewHabit] = useState('');

  const toggleToday = (id: number) => {
    setHabits((hs) =>
      hs.map((h) => {
        if (h.id !== id) return h;
        const weeklyDone = [...h.weeklyDone];
        weeklyDone[6] = h.completedToday ? 0 : 1;
        return {
          ...h,
          completedToday: !h.completedToday,
          streak: h.completedToday ? Math.max(0, h.streak - 1) : h.streak + 1,
          weeklyDone,
        };
      })
    );
  };

  const addHabit = () => {
    const name = newHabit.trim();
    if (!name) return;
    setHabits((hs) => [
      ...hs,
      {
        id: Date.now(),
        name,
        emoji: '✨',
        streak: 0,
        completedToday: false,
        weeklyDone: [0, 0, 0, 0, 0, 0, 0],
      },
    ]);
    setNewHabit('');
  };

  const doneToday = habits.filter((h) => h.completedToday).length;

  return (
    <DashboardLayout
      title="Habit Tracker"
      subtitle="Small daily wins add up. All data shown is demonstration data."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WidgetCard
            title="Today's habits"
            action={
              <span className="rounded-full bg-mint-100 px-3.5 py-1.5 text-xs font-bold text-teal-700">
                {doneToday} of {habits.length} done
              </span>
            }
          >
            <div className="space-y-3">
              {habits.map((h) => (
                <div
                  key={h.id}
                  className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-200 ${
                    h.completedToday ? 'border-mint-400/40 bg-mint-50' : 'border-navy-800/5 bg-warm-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleToday(h.id)}
                    aria-label={h.completedToday ? `Mark ${h.name} incomplete` : `Mark ${h.name} complete`}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                      h.completedToday
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-ink-200 bg-white hover:border-teal-400'
                    }`}
                  >
                    {h.completedToday && <Check className="h-4 w-4" strokeWidth={3} />}
                  </button>
                  <span className="text-xl">{h.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-800">{h.name}</p>
                    <div className="mt-1.5 flex gap-1">
                      {h.weeklyDone.map((done, i) => (
                        <span
                          key={i}
                          title={days[i]}
                          className={`h-1.5 w-5 rounded-full ${done ? 'bg-mint-400' : 'bg-warm-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-warm-100 px-3 py-1 text-xs font-bold text-navy-800">
                    <Flame className="h-3.5 w-3.5 text-warning" /> {h.streak}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-3">
              <input
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addHabit()}
                placeholder="Add a new habit, e.g. “10 deep breaths”"
                className="flex-1 rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              <Button onClick={addHabit} disabled={!newHabit.trim()}>
                <Plus className="h-4 w-4" /> Add
              </Button>
            </div>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="This week's completion">
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-semibold text-navy-800">
                {Math.round(
                  (habits.reduce((s, h) => s + h.weeklyDone.reduce((a, b) => a + b, 0), 0) /
                    (habits.length * 7)) *
                    100
                )}
                %
              </span>
              <Target className="h-8 w-8 text-teal-500" />
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-warm-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mint-400 to-teal-500 transition-all duration-500"
                style={{
                  width: `${
                    (habits.reduce((s, h) => s + h.weeklyDone.reduce((a, b) => a + b, 0), 0) /
                      (habits.length * 7)) *
                    100
                  }%`,
                }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-500">
              Percentage of habits completed across the last 7 days.
            </p>
          </WidgetCard>

          <WidgetCard title="Top streaks">
            <div className="space-y-3">
              {[...habits]
                .sort((a, b) => b.streak - a.streak)
                .slice(0, 3)
                .map((h, i) => (
                  <div key={h.id} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lavender-100 text-sm font-bold text-lavender-600">
                      {i + 1}
                    </span>
                    <span className="text-lg">{h.emoji}</span>
                    <span className="flex-1 truncate text-sm font-medium text-navy-800">{h.name}</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-navy-800">
                      <Flame className="h-3.5 w-3.5 text-warning" /> {h.streak}d
                    </span>
                  </div>
                ))}
            </div>
          </WidgetCard>

          <div className="rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Flame className="h-4 w-4 text-mint-300" /> Keep it going
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-100">
              Your 12-day walking streak is your longest yet. Habits repeated for three weeks start
              to feel automatic — you are over a third of the way there.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
