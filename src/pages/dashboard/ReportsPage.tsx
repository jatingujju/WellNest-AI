import { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { LiveChart, ErrorText } from '@/components/dashboard/LiveWidgets';
import { useAction, useAccountData } from '@/lib/store';
import { downloadJson, numberLabel, formatDay } from '@/lib/api';


export function ReportsPage() {
  const data=useAccountData(),action=useAction();
  const [range,setRange]=useState<'week'|'month'>('week');
  const report=range==='week'?data.week:data.month;
  const highlights=[
    {label:'Mood',value:numberLabel(report.mood_average,' / 5'),detail:report.mood_count+' recorded check-ins'},
    {label:'Sleep',value:numberLabel(report.sleep_average,'h avg'),detail:report.sleep_count+' recorded nights'},
    {label:'Habits',value:report.habit_percent===null?'No habits':report.habit_percent+'%',detail:report.habit_completed+' of '+report.habit_opportunities+' check-offs'},
    {label:'Journal',value:report.journal_count+' entries',detail:'Entries within the selected dates'},
  ];
  const summary = [
    report.mood_count ? 'Average mood was '+numberLabel(report.mood_average,'/5')+' across '+report.mood_count+' check-ins.' : 'You have not recorded any mood check-ins in this period.',
    report.sleep_count ? 'Average recorded sleep was '+numberLabel(report.sleep_average,' hours')+'.' : 'You have not recorded any sleep logs in this period.',
    report.habit_opportunities ? 'You completed '+report.habit_completed+' of '+report.habit_opportunities+' habit check-offs.' : 'Add a habit to start tracking daily completion.',
    'You wrote '+report.journal_count+' journal entries.',
  ];
  return <DashboardLayout title="Wellness Reports" subtitle="Summaries calculated from your own recorded data.">
    <div className="grid gap-5 xl:grid-cols-3">
      <div className="space-y-5 xl:col-span-2">
        <WidgetCard title="Your wellness summary" action={<div className="flex rounded-full bg-warm-100 p-1">{(['week','month'] as const).map(r=><button key={r} aria-pressed={range===r} onClick={()=>setRange(r)} className={'rounded-full px-3 py-1.5 text-xs font-semibold '+(range===r?'bg-white shadow-soft':'text-ink-500')}>{r==='week'?'Last 7 days':'Last 30 days'}</button>)}</div>}>
          <p className="mb-4 text-sm text-ink-500">{formatDay(report.start)} to {formatDay(report.end)}</p><LiveChart data={report.daily}/>
        </WidgetCard>
        <WidgetCard title="Highlights"><div className="grid gap-4 sm:grid-cols-2">{highlights.map(h=><div key={h.label} className="rounded-2xl bg-warm-100 p-5"><p className="text-xs font-semibold text-ink-500">{h.label}</p><p className="mt-2 font-display text-xl font-semibold">{h.value}</p><p className="mt-2 text-sm text-ink-600">{h.detail}</p></div>)}</div></WidgetCard>
        <WidgetCard title="Weekly and monthly reflection"><div className="rounded-2xl bg-mint-50 p-5 text-sm text-ink-700 space-y-2">{summary.map(s=><p key={s}>{s}</p>)}</div><p className="mt-3 text-xs text-ink-500">These observations are descriptive calculations from your logged records.</p></WidgetCard>
      </div>
      <div className="space-y-5"><WidgetCard title="Download report"><p className="mb-4 text-sm text-ink-600">Download the selected range as a JSON report, including the daily measurements.</p><Button disabled={action.busy} onClick={()=>void action.run(async()=>{const result=report;downloadJson('wellnest-'+range+'-'+result.end+'.json',result);})}><Download className="h-4 w-4"/>Download report</Button><ErrorText message={action.error}/></WidgetCard><WidgetCard title="Ask Nest"><Sparkles className="h-6 w-6 text-teal-600"/><p className="mt-2 text-sm text-ink-600">Ask about a specific part of your recorded patterns.</p><Button to="/dashboard/assistant" className="mt-4" variant="secondary">Open assistant</Button></WidgetCard></div>
    </div>
  </DashboardLayout>;
}
