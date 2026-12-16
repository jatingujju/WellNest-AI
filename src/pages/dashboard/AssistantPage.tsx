import { useEffect, useRef, useState } from 'react';
import { Bot, Send } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useAccountData, useAction } from '@/lib/store';
import { answer,ready } from '@/lib/nest';
import { localDay, type Message } from '@/lib/api';

export function AssistantPage(){
  const data=useAccountData(),action=useAction();
  const [input,setInput]=useState(''), [transient,setTransient]=useState<Message[]>([]), [mode,setMode]=useState('');
  const [canUse,available]=useState(false),[useAI,enable]=useState(false);
  useEffect(()=>{void ready().then(available)},[]);
  const end=useRef<HTMLDivElement>(null);
  const messages=[...data.messages.slice().reverse(),...transient];
  useEffect(()=>{end.current?.scrollIntoView({behavior:'smooth',block:'nearest'});},[data.messages,transient]);
  const send=()=>{const text=input.trim();if(!text)return;void action.run(async()=>{
    const day=localDay();
    const result=await answer(data,text,useAI);
    setInput('');setMode(result.mode);
    setTransient(p=>[...p,{id:crypto.randomUUID(),day,role:'user',text},{id:crypto.randomUUID(),day,role:'assistant',text:result.text,mode:result.mode}]);
  });};
  return <DashboardLayout title="Wellness Assistant" subtitle="Ask for an explanation of your recorded wellness patterns.">
    <div className="grid gap-5 xl:grid-cols-3"><div className="flex min-h-[520px] flex-col rounded-3xl bg-white p-6 shadow-soft xl:col-span-2">
      <div className="mb-4 flex items-center gap-3 border-b border-navy-800/5 pb-4"><span className="rounded-xl bg-mint-100 p-3"><Bot className="h-5 w-5 text-teal-600"/></span><div><strong>Nest</strong><p className="text-xs text-ink-500">{mode==='browser'?'On-device AI selected the topic':mode==='rules'?'Rules-based analysis':mode==='safety'?'Support response':'Rules-based summaries'}</p></div></div>
      <div className="min-h-60 flex-1 space-y-4 overflow-auto">{messages.length===0&&<p className="rounded-2xl bg-warm-100 p-4 text-sm text-ink-600">Ask me about your mood, sleep, habits, journal activity or weekly report.</p>}{messages.map(m=><div key={m.id} className={'flex '+(m.role==='user'?'justify-end':'justify-start')}><p className={'max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm '+(m.role==='user'?'bg-navy-800 text-white':'bg-warm-100 text-ink-700')}>{m.text}</p></div>)}{action.busy&&<p role="status" className="text-xs text-ink-500">Checking your records…</p>}<div ref={end}/></div>
      <form className="mt-4 flex gap-3" onSubmit={e=>{e.preventDefault();send();}}><input aria-label="Message to Nest" className={fieldClass} value={input} maxLength={1500} onChange={e=>setInput(e.target.value)} placeholder="Ask about your patterns…"/><button type="submit" aria-label="Send message" disabled={!input.trim()||action.busy} className="rounded-full bg-navy-800 px-4 text-white disabled:opacity-40"><Send className="h-4 w-4"/></button></form><ErrorText message={action.error}/>
    </div><div className="space-y-5"><WidgetCard title="Topic selection">{canUse?<label><input type="checkbox" checked={useAI} onChange={e=>enable(e.target.checked)}/> Use on-device AI to classify my question. Only the question goes to the browser model. If unavailable, rules take over.</label>:<p className="text-sm">Rules are active. No built-in browser model is ready on this device.</p>}</WidgetCard><WidgetCard title="Try asking"><div className="space-y-2">{['How is my mood trending?','What are my sleep patterns?','Which habits did I complete?','Summarize my week'].map(q=><button key={q} onClick={()=>setInput(q)} className="w-full rounded-2xl bg-warm-100 px-4 py-3 text-left text-sm">{q}</button>)}</div></WidgetCard><WidgetCard title="About Nest"><p className="text-sm leading-relaxed text-ink-600">Nest uses your logs to calculate summaries. Chat is cleared when you leave. Nest cannot diagnose conditions, provide treatment, or replace professional or emergency care.</p></WidgetCard></div></div>
  </DashboardLayout>;
}
