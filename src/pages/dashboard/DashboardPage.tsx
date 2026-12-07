import { useState } from 'react';
import {
  ArrowRight,
  BookHeart,
  CalendarCheck,
  CheckCircle2,
  MoonStar,
  Quote,
  Smile,
  Sparkles,
} from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { WeeklyChart } from '@/components/dashboard/WeeklyChart';
import { Button } from '@/components/ui/Button';
import {
  demoChatMessages,
  demoHabits,
  demoJournalEntries,
  demoMoodEntries,
  demoSleepEntries,
  demoWeeklyTrend,
  demoUserName,
} from '@/data/mockData';

const moodEmoji: Record<string, string> = {
  Great: '😄',
  Good: '🙂',
  Okay: '😐',
  Low: '😞',
};

const quickActions = [
  { label: 'Log your mood', to: '/dashboard/mood', icon: Smile, color: 'bg-mint-100 text-teal-600' },
  { label: 'Log your sleep', to: '/dashboard/sleep', icon: MoonStar, color: 'bg-navy-50 text-navy-500' },
  { label: 'Check off habits', to: '/dashboard/habits', icon: CalendarCheck, color: 'bg-lavender-100 text-lavender-600' },
  { label: 'Write in journal', to: '/dashboard/journal', icon: BookHeart, color: 'bg-mint-100 text-teal-600' },
];

export function DashboardPage() {
  const [assistantSeed, setAssistantSeed] = useState(0);

  const avgSleep = demoSleepEntries.reduce((sum, e) => sum + e.hours, 0) / demoSleepEntries.length;
  const avgMood = demoMoodEntries.reduce((sum, e) => sum + e.moodScore, 0) / demoMoodEntries.length;
  const habitsDone = demoHabits.filter((h) => h.completedToday).length;
  const latestEntry = demoJournalEntries[0];
  const assistant = demoChatMessages[assistantSeed % 2 === 0 ? 1 : 3];

  return (
    <DashboardLayout
      title={`Good morning, ${demoUserName}`}
      subtitle="Here is your wellness overview for today. All data shown is demonstration data."
    >
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Smile className="h-5 w-5" />}
          label="Mood today"
          value="Good"
          detail={`${moodEmoji['Good']} 7-day average: ${avgMood.toFixed(1)} / 5`}
        />
        <StatCard
          icon={<MoonStar className="h-5 w-5" />}
          label="Last night's sleep"
          value="7h 30m"
          detail={`7-day average: ${avgSleep.toFixed(1)}h`}
          iconClass="bg-navy-50 text-navy-500"
        />
        <StatCard
          icon={<CalendarCheck className="h-5 w-5" />}
          label="Habits today"
          value={`${habitsDone} of ${demoHabits.length}`}
          detail="Longest streak: 12 days"
          iconClass="bg-lavender-100 text-lavender-600"
        />
        <StatCard
          icon={<Sparkles className="h-5 w-5" />}
          label="Weekly wellness"
          value="Trending up"
          detail="Mood up 12% vs. last week"
          iconClass="bg-mint-100 text-teal-600"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <WidgetCard
          title="This week's wellness"
          className="xl:col-span-2"
          action={
            <Button to="/dashboard/reports" variant="secondary" size="sm">
              Full report <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          }
        >
          <WeeklyChart data={demoWeeklyTrend} series={['mood', 'sleep', 'habits']} />
        </WidgetCard>

        <WidgetCard
          title="Today's mood"
          action={
            <Button to="/dashboard/mood" variant="secondary" size="sm">
              Update
            </Button>
          }
        >
          <div className="flex flex-col items-center py-4">
            <span className="text-6xl" role="img" aria-label="Good mood">
              {moodEmoji['Good']}
            </span>
            <p className="mt-3 font-display text-xl font-semibold text-navy-800">Good</p>
            <p className="mt-1 text-center text-sm text-ink-500">
              “Morning walk helped me start the day focused.”
            </p>
            <div className="mt-5 flex gap-1.5">
              {demoMoodEntries.slice(0, 7).map((m) => (
                <span key={m.id} className="text-lg" title={m.day}>
                  {m.emoji}
                </span>
              ))}
            </div>
          </div>
        </WidgetCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <WidgetCard
          title="Sleep this week"
          action={
            <Button to="/dashboard/sleep" variant="secondary" size="sm">
              Details
            </Button>
          }
        >
          <div className="flex h-32 items-end gap-2">
            {demoSleepEntries.map((s) => (
              <div key={s.id} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-lg ${s.hours < 6 ? 'bg-lavender-300' : 'bg-gradient-to-t from-navy-500 to-navy-300'}`}
                  style={{ height: `${(s.hours / 9) * 96}px` }}
                  title={`${s.day}: ${s.hours}h`}
                />
                <span className="text-[11px] font-medium text-ink-400">{s.day}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-warm-100 px-4 py-3 text-xs leading-relaxed text-ink-600">
            Thursday's short night was followed by your lowest mood day — rest seems to matter for
            your week.
          </p>
        </WidgetCard>

        <WidgetCard
          title="Habit completion"
          action={
            <Button to="/dashboard/habits" variant="secondary" size="sm">
              All habits
            </Button>
          }
        >
          <div className="mb-5 flex items-center gap-4">
            <span className="font-display text-3xl font-semibold text-navy-800">
              {Math.round((habitsDone / demoHabits.length) * 100)}%
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-warm-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mint-400 to-teal-500 transition-all duration-500"
                style={{ width: `${(habitsDone / demoHabits.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="space-y-3">
            {demoHabits.slice(0, 4).map((h) => (
              <div key={h.id} className="flex items-center gap-3">
                {h.completedToday ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" />
                ) : (
                  <span className="h-5 w-5 shrink-0 rounded-full border-2 border-ink-200" />
                )}
                <span className="text-lg">{h.emoji}</span>
                <span className="flex-1 truncate text-sm font-medium text-navy-800">{h.name}</span>
                <span className="text-xs font-semibold text-ink-400">{h.streak}d</span>
              </div>
            ))}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Recent journal activity"
          action={
            <Button to="/dashboard/journal" variant="secondary" size="sm">
              Open journal
            </Button>
          }
        >
          <div className="rounded-2xl bg-lavender-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-lavender-600">
              <Quote className="h-3.5 w-3.5" /> Latest entry
            </p>
            <p className="mt-2 text-sm font-semibold text-navy-800">{latestEntry.title}</p>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-600">
              {latestEntry.excerpt}
            </p>
            <p className="mt-3 text-xs text-ink-400">
              {latestEntry.date} · Mood: {latestEntry.mood}
            </p>
          </div>
          <div className="mt-4 space-y-2">
            {demoJournalEntries.slice(1, 3).map((j) => (
              <div key={j.id} className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-warm-100">
                <span className="truncate text-sm text-ink-600">{j.title}</span>
                <span className="ml-3 shrink-0 text-xs text-ink-400">{j.date.split(',')[0]}</span>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white xl:col-span-2">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(400px 200px at 90% 0%, rgba(111,224,193,0.25), transparent 65%)',
            }}
          />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 font-display text-base font-semibold">
                <Sparkles className="h-5 w-5 text-mint-300" /> AI Wellness Assistant
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAssistantSeed((s) => s + 1)}
                  className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-mint-200 transition-colors hover:bg-white/10"
                >
                  Another tip
                </button>
                <Button to="/dashboard/assistant" variant="ghost" size="sm">
                  Open chat <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
            <p className="mt-5 max-w-2xl rounded-2xl rounded-bl-md bg-white/10 p-4 text-sm leading-relaxed text-navy-50">
              {assistant.text}
            </p>
            <p className="mt-4 text-xs text-navy-200">
              Reflective wellness guidance from your own demo patterns — never a diagnosis.
            </p>
          </div>
        </div>

        <WidgetCard title="Quick actions">
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((a) => (
              <Button key={a.label} to={a.to} variant="secondary" className="!justify-start !gap-2.5">
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${a.color}`}>
                  <a.icon className="h-4 w-4" />
                </span>
                <span className="text-left text-xs font-semibold leading-tight">{a.label}</span>
              </Button>
            ))}
          </div>
        </WidgetCard>
      </div>
    </DashboardLayout>
  );
}
