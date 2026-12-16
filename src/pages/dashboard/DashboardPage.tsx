import { BookHeart, CalendarCheck, MoonStar, Smile, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { LiveChart, Empty } from '@/components/dashboard/LiveWidgets';
import { Button } from '@/components/ui/Button';
import { localDay, numberLabel, formatDay } from '@/lib/api';
import { useAccountData } from '@/lib/store';

const actions = [
  {label:'Log your mood', to:'/dashboard/mood', icon:Smile},
  {label:'Log your sleep', to:'/dashboard/sleep', icon:MoonStar},
  {label:'Check off habits', to:'/dashboard/habits', icon:CalendarCheck},
  {label:'Write in journal', to:'/dashboard/journal', icon:BookHeart},
];

export function DashboardPage() {
  const data = useAccountData();
  const today = localDay();
  const mood = data.mood.find(r => r.day === today);
  const sleep = data.sleep.find(r => r.day === today);
  const done = data.completions.filter(r => r.day === today).length;
  const latest = data.journal[0];
  return <DashboardLayout title={'Hello, ' + data.user.name.split(' ')[0]} subtitle="Your recorded wellness overview for today.">
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard icon={<Smile className="h-5 w-5"/>} label="Mood today" value={mood ? mood.emoji + ' ' + mood.mood : 'Not logged'} detail={'7-day average: ' + numberLabel(data.week.mood_average, ' / 5')}/>
      <StatCard icon={<MoonStar className="h-5 w-5"/>} label="Last night's sleep" value={sleep ? numberLabel(sleep.hours, 'h') : 'Not logged'} detail={'7-day average: ' + numberLabel(data.week.sleep_average, 'h')}/>
      <StatCard icon={<CalendarCheck className="h-5 w-5"/>} label="Habits today" value={done + ' of ' + data.habits.length} detail={'Weekly completion: ' + (data.week.habit_percent === null ? 'No habits' : data.week.habit_percent + '%')}/>
      <StatCard icon={<BookHeart className="h-5 w-5"/>} label="Journal entries" value={String(data.week.journal_count)} detail="In the last 7 days"/>
    </div>
    <div className="mt-6 grid gap-5 xl:grid-cols-3">
      <WidgetCard title="This week's wellness" className="xl:col-span-2" action={<Button to="/dashboard/reports" size="sm" variant="secondary">Full report</Button>}>
        <LiveChart data={data.week.daily}/>
      </WidgetCard>
      <WidgetCard title="Today's mood"><div className="py-4 text-center"><p className="text-5xl">{mood?.emoji || '○'}</p><p className="mt-3 font-semibold">{mood?.mood || 'No check-in yet'}</p>{mood?.note && <p className="mt-2 text-sm text-ink-600">{mood.note}</p>}<Button to="/dashboard/mood" className="mt-4" variant="secondary">Check in</Button></div></WidgetCard>
      <WidgetCard title="Quick actions"><div className="space-y-3">{actions.map(a => <Button key={a.to} to={a.to} variant="secondary" className="w-full"><a.icon className="h-4 w-4"/>{a.label}</Button>)}</div></WidgetCard>
      <WidgetCard title="Latest journal entry" className="xl:col-span-1">{latest ? <><p className="text-xs text-ink-500">{formatDay(latest.day)}</p><p className="mt-3 whitespace-pre-wrap text-sm text-ink-700 line-clamp-6">{latest.text}</p></> : <Empty text="Your first reflection will appear here."/>}<Button to="/dashboard/journal" size="sm" className="mt-3">Open journal</Button></WidgetCard>
      <WidgetCard title="Wellness assistant"><div className="rounded-2xl bg-mint-50 p-4 text-sm text-ink-700"><Sparkles className="mb-2 h-5 w-5 text-teal-600"/>Ask for a summary of your logged sleep, mood, habits or journal activity.</div><Button to="/dashboard/assistant" className="mt-4">Ask Nest</Button></WidgetCard>
    </div>
  </DashboardLayout>;
}
