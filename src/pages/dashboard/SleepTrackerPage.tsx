import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { LiveChart, Empty, ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useWellNest, useAccountData, useAction } from '@/lib/store';
import { localDay, formatDay, numberLabel, type Sleep } from '@/lib/api';

const qualities = ['Excellent','Good','Fair','Poor'] as const;
export function SleepTrackerPage() {
  const data = useAccountData(), store = useWellNest(), action = useAction();
  const [day,setDay] = useState(localDay());
  const existing = data.sleep.find(r=>r.day===day);
  const [bed,setBed] = useState(existing?.bed_time || '22:30'), [wake,setWake] = useState(existing?.wake_time || '06:30');
  const [quality,setQuality] = useState<Sleep['quality']>(existing?.quality || 'Good');
  const [notice,setNotice] = useState('');
  return <DashboardLayout title="Sleep Tracker" subtitle="Record the night ending on the selected date.">
    <div className="grid gap-5 xl:grid-cols-3">
      <WidgetCard title="Sleep log" className="xl:col-span-2">
        <label className="block text-sm font-medium">Wake date<input type="date" className={fieldClass+' mt-2'} value={day} max={localDay()} onChange={e=>{const date=e.target.value;setDay(date);const old=data.sleep.find(r=>r.day===date);setBed(old?.bed_time||'22:30');setWake(old?.wake_time||'06:30');setQuality(old?.quality||'Good');setNotice('');}}/></label>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">Bedtime<input type="time" className={fieldClass+' mt-2'} value={bed} onChange={e=>{setBed(e.target.value);setNotice('');}}/></label>
          <label className="text-sm font-medium">Wake time<input type="time" className={fieldClass+' mt-2'} value={wake} onChange={e=>{setWake(e.target.value);setNotice('');}}/></label>
        </div>
        <p className="mt-6 text-sm font-medium">How rested do you feel?</p><div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{qualities.map(q=><button key={q} aria-pressed={quality===q} type="button" className={'rounded-2xl border-2 p-3 text-sm font-semibold '+(quality===q?'border-mint-400 bg-mint-50':'border-transparent bg-warm-100')} onClick={()=>{setQuality(q);setNotice('');}}>{q}</button>)}</div>
        <Button className="mt-6" disabled={!day||!bed||!wake||bed===wake||action.busy} onClick={()=>void action.run(async()=>{await store.mutate('/sleep','POST',{day,bed_time:bed,wake_time:wake,quality});setNotice('Sleep log saved.');})}>Save sleep log</Button>
        {notice&&<p role="status" className="mt-2 text-sm text-teal-600">{notice}</p>}<ErrorText message={action.error}/>
      </WidgetCard>
      <WidgetCard title="Recorded sleep trend"><LiveChart data={data.week.daily} keys={['sleep']}/><p className="mt-4 text-sm text-ink-600">{data.week.sleep_count} logged nights. Average: {numberLabel(data.week.sleep_average,'h')}.</p></WidgetCard>
    </div>
    <WidgetCard title="Recent nights" className="mt-6">{data.sleep.length===0?<Empty text="No sleep logs yet."/>:<div className="space-y-3">{data.sleep.slice(0,14).map(s=><div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-warm-50 p-4 text-sm"><strong>{formatDay(s.day)}</strong><span>{s.bed_time} to {s.wake_time}</span><span>{s.quality}</span><strong>{numberLabel(s.hours,'h')}</strong></div>)}</div>}</WidgetCard>
  </DashboardLayout>;
}
