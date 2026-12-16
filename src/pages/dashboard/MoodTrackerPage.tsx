import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { LiveChart, Empty, ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useWellNest, useAccountData, useAction } from '@/lib/store';
import { localDay, formatDay, type Mood } from '@/lib/api';

const options = [{label:'Great',emoji:'😄'}, {label:'Good',emoji:'🙂'}, {label:'Okay',emoji:'😐'}, {label:'Low',emoji:'😞'}] as const;
const factors = ['Work stress','Slept well','Exercised','Time with family','Time outdoors','Skipped meals'];

export function MoodTrackerPage() {
  const data = useAccountData(), store = useWellNest(), action = useAction();
  const [day, setDay] = useState(localDay());
  const saved = data.mood.find(r => r.day === day);
  const [selected, setSelected] = useState<Mood['mood'] | null>(saved?.mood ?? null);
  const [note, setNote] = useState(saved?.note ?? '');
  const [picked, setPicked] = useState<string[]>(saved?.factors ?? []);
  const [notice, setNotice] = useState('');
  const changeDay = (value: string) => {
    setDay(value);
    const entry = data.mood.find(r => r.day === value);
    setSelected(entry?.mood ?? null); setNote(entry?.note ?? ''); setPicked(entry?.factors ?? []); setNotice('');
  };
  return <DashboardLayout title="Mood Tracker" subtitle="A daily check-in with yourself.">
    <div className="grid gap-5 xl:grid-cols-3">
      <WidgetCard title="How are you feeling?" className="xl:col-span-2">
        <label className="block text-sm font-medium text-navy-800">Date<input type="date" value={day} max={localDay()} onChange={e=>changeDay(e.target.value)} className={fieldClass+' mt-2'}/></label>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{options.map(o=><button key={o.label} type="button" aria-pressed={selected===o.label} onClick={()=>{setSelected(o.label);setNotice('');}} className={'flex flex-col items-center gap-2 rounded-2xl border-2 px-4 py-5 '+(selected===o.label?'border-mint-400 bg-mint-50':'border-transparent bg-warm-100 hover:border-mint-400')}><span className="text-3xl">{o.emoji}</span><span className="text-sm font-semibold">{o.label}</span></button>)}</div>
        <label className="mt-6 block text-sm font-medium">What shaped your mood? (optional)<textarea className={fieldClass+' mt-2'} rows={3} maxLength={2000} value={note} onChange={e=>{setNote(e.target.value);setNotice('');}}/></label>
        <div className="mt-5 flex flex-wrap gap-2">{factors.map(f=><button key={f} aria-pressed={picked.includes(f)} type="button" className={'rounded-full px-3 py-2 text-xs '+(picked.includes(f)?'bg-navy-800 text-white':'bg-warm-100')} onClick={()=>{setPicked(xs=>xs.includes(f)?xs.filter(x=>x!==f):[...xs,f]);setNotice('');}}>{f}</button>)}</div>
        <Button className="mt-6" disabled={!selected || !day || action.busy} onClick={()=>void action.run(async()=>{await store.mutate('/mood','POST',{day,mood:selected,note,factors:picked});setNotice('Check-in saved.');})}>Save check-in</Button>
        {notice && <p role="status" className="mt-2 text-sm text-teal-600">{notice}</p>}<ErrorText message={action.error}/>
      </WidgetCard>
      <WidgetCard title="Mood trend"><LiveChart data={data.week.daily} keys={['mood']}/><p className="mt-4 text-sm text-ink-600">{data.week.mood_count} check-ins recorded in the last 7 days.</p></WidgetCard>
    </div>
    <WidgetCard title="Recent check-ins" className="mt-6">{data.mood.length===0?<Empty text="No check-ins yet."/>:<div className="space-y-3">{data.mood.slice(0,14).map(m=><div key={m.id} className="rounded-2xl bg-warm-50 p-4"><p className="font-semibold">{m.emoji} {m.mood} <span className="ml-2 text-xs font-normal text-ink-500">{formatDay(m.day)}</span></p><p className="mt-1 whitespace-pre-wrap text-sm text-ink-600">{m.note}</p></div>)}</div>}</WidgetCard>
  </DashboardLayout>;
}
