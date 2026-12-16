import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { Empty, ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useWellNest, useAccountData, useAction } from '@/lib/store';
import { formatDay } from '@/lib/api';

const prompts=['What gave you energy today?','What is one thing you handled well this week?','What would make tomorrow easier?','What are you grateful for right now?','What drained you today, and what restored you?'];
export function JournalPage(){
  const data=useAccountData(),store=useWellNest(),action=useAction();
  const [draft,setDraft]=useState(''),[prompt,setPrompt]=useState(0),[query,setQuery]=useState(''),[notice,setNotice]=useState('');
  const filtered=data.journal.filter(e=>e.text.toLowerCase().includes(query.toLowerCase()));
  return <DashboardLayout title="Private Journal" subtitle="A quiet space for your thoughts, saved in your account.">
    <div className="grid gap-5 xl:grid-cols-3"><WidgetCard title="New entry" className="xl:col-span-2">
      <div className="mt-4 rounded-2xl bg-lavender-50 p-4"><div className="flex justify-between gap-2 text-sm"><strong>Prompt</strong><button onClick={()=>setPrompt(p=>(p+1)%prompts.length)} className="rounded-full bg-white px-3 py-1 text-xs font-semibold">New prompt</button></div><p className="mt-2 text-sm">{prompts[prompt]}</p></div>
      <textarea aria-label="Journal entry" className={fieldClass+' mt-4'} rows={6} maxLength={10000} value={draft} onChange={e=>{setDraft(e.target.value);setNotice('');}} placeholder="Write freely…"/>
      <Button className="mt-4" disabled={!draft.trim()||action.busy} onClick={()=>void action.run(async()=>{await store.mutate('/journal','POST',{text:draft,prompt:prompts[prompt]});setDraft('');setNotice('Entry saved.');})}>Save entry</Button>
      {notice&&<p role="status" className="mt-2 text-sm text-teal-600">{notice}</p>}<ErrorText message={action.error}/>
    </WidgetCard><WidgetCard title="Journal at a glance"><p className="font-display text-3xl font-semibold">{data.week.journal_count}</p><p className="mt-2 text-sm text-ink-600">Entries in the last seven days</p><p className="mt-5 text-sm text-ink-600">Your journal content is stored in the connected database and is excluded from model requests.</p></WidgetCard></div>
    <WidgetCard title="Past entries" className="mt-6" action={<input aria-label="Search entries" className={fieldClass+' max-w-48'} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search entries"/>}>
      {filtered.length===0?<Empty text="No matching journal entries."/>:<div className="space-y-3">{filtered.map(e=><article key={e.id} className="rounded-2xl bg-warm-50 p-4"><p className="text-xs text-ink-500">{formatDay(e.day)} · {e.prompt}</p><p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink-700">{e.text}</p></article>)}</div>}
    </WidgetCard>
  </DashboardLayout>;
}
