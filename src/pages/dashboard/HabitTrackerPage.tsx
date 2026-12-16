import { useState } from 'react';
import { Check } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { LiveChart, Empty, ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useWellNest, useAccountData, useAction } from '@/lib/store';
import { localDay } from '@/lib/api';

export function HabitTrackerPage() {
  const data=useAccountData(), store=useWellNest(), action=useAction();
  const [name,setName]=useState(''), [day,setDay]=useState(localDay());
  const habits=data.habits.filter(h=>h.day<=day);
  const completed=new Set(data.completions.filter(c=>c.day===day).map(c=>c.habit_id));
  const count=habits.filter(h=>completed.has(h.id)).length;
  return <DashboardLayout title="Habit Tracker" subtitle="Build consistency one recorded day at a time.">
    <div className="grid gap-5 xl:grid-cols-3">
      <WidgetCard title="Daily habits" className="xl:col-span-2">
        <label className="block text-sm font-medium">Date<input type="date" value={day} max={localDay()} className={fieldClass+' mt-2'} onChange={e=>setDay(e.target.value)}/></label>
        <p className="my-4 text-sm font-semibold">{count} of {habits.length} completed</p>
        {habits.length===0?<Empty text="Add a habit to get started."/>:<div className="space-y-3">{habits.map(h=><button key={h.id} type="button" aria-pressed={completed.has(h.id)} disabled={action.busy||!day} className="flex w-full items-center gap-3 rounded-2xl bg-warm-50 p-4 text-left" onClick={()=>void action.run(()=>store.mutate('/habits/'+h.id+'/completion','POST',{day,completed:!completed.has(h.id)}))}><span className={'flex h-7 w-7 items-center justify-center rounded-full border-2 '+(completed.has(h.id)?'border-teal-600 bg-teal-600 text-white':'border-ink-200')}>{completed.has(h.id)&&<Check className="h-4 w-4"/>}</span><span className="flex-1 font-semibold text-navy-800">{h.name}</span><span className="text-xs text-ink-500">{completed.has(h.id)?'Done':'Open'}</span></button>)}</div>}
        <form className="mt-5 flex flex-col gap-3 sm:flex-row" onSubmit={e=>{e.preventDefault();void action.run(async()=>{await store.mutate('/habits','POST',{name,day:localDay()});setName('');});}}>
          <input aria-label="New habit name" className={fieldClass} maxLength={100} placeholder="Name a new daily habit" value={name} onChange={e=>setName(e.target.value)}/><Button type="submit" disabled={!name.trim()||action.busy}>Add habit</Button>
        </form><ErrorText message={action.error}/>
      </WidgetCard>
      <WidgetCard title="Habit completion trend"><LiveChart data={data.week.daily} keys={['habits']}/><p className="mt-4 text-sm text-ink-600">{data.week.habit_completed} of {data.week.habit_opportunities} scheduled check-offs completed over the last seven days.</p></WidgetCard>
    </div>
  </DashboardLayout>;
}
