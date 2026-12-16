export type Account = { id: string; name: string; email: string };
export type Mood = { id: string; day: string; mood: 'Great' | 'Good' | 'Okay' | 'Low'; score: number; emoji: string; note: string; factors: string[] };
export type Sleep = { id: string; day: string; bed_time: string; wake_time: string; quality: 'Excellent' | 'Good' | 'Fair' | 'Poor'; hours: number };
export type Habit = { id: string; day: string; name: string };
export type Completion = { id: string; day: string; habit_id: string };
export type Journal = { id: string; day: string; text: string; prompt: string };
export type Message = { id: string; day: string; role: 'user' | 'assistant'; text: string; mode?: string; topic?: string };
export type Daily = { day: string; mood: number | null; sleep: number | null; habits: number | null };
export type Report = {
  start: string; end: string; days: number; mood_average: number | null; mood_count: number;
  sleep_average: number | null; sleep_count: number; habit_count: number;
  habit_completed: number; habit_opportunities: number; habit_percent: number | null;
  journal_count: number; daily: Daily[];
};
export type State = {
  user: Account; mood: Mood[]; sleep: Sleep[]; habits: Habit[]; completions: Completion[];
  journal: Journal[]; messages: Message[]; week: Report; month: Report;
};

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}


export function localDay(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}
export function formatDay(day: string) {
  return new Date(day + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
export function numberLabel(n: number | null, suffix = '') {
  return n === null ? 'No data' : n.toFixed(1) + suffix;
}
export function downloadJson(filename: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

import {supabase} from './supabase';
import type {Database} from './database.types';
type Tables=Database['public']['Tables'];
type Logs=Pick<State,'mood'|'sleep'|'habits'|'completions'|'journal'>;
const moodMap={Great:[5,'😄'],Good:[4,'🙂'],Okay:[3,'😐'],Low:[2,'😞']} as const;
export function report(logs:Logs,end:string,days:number):Report{
 const daily:Daily[]=[];
 let habit_completed=0,habit_opportunities=0;
 for(let i=days-1;i>=0;i--){
  const dt=new Date(end+'T12:00:00');dt.setDate(dt.getDate()-i);const day=localDay(dt);
  const scheduled=logs.habits.filter(h=>h.day<=day);
  const done=scheduled.filter(h=>logs.completions.some(c=>c.day===day&&c.habit_id===h.id)).length;
  habit_completed+=done;habit_opportunities+=scheduled.length;
  daily.push({day,mood:logs.mood.find(m=>m.day===day)?.score??null,sleep:logs.sleep.find(s=>s.day===day)?.hours??null,habits:scheduled.length?Math.round(done*100/scheduled.length):null});
 }
 const start=daily[0].day;
 const mean=(a:number[])=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
 const m=daily.flatMap(d=>d.mood===null?[]:[d.mood]),s=daily.flatMap(d=>d.sleep===null?[]:[d.sleep]);
 return {start,end,days,daily,mood_count:m.length,mood_average:mean(m),sleep_count:s.length,sleep_average:mean(s),habit_count:logs.habits.length,habit_completed,habit_opportunities,habit_percent:habit_opportunities?Math.round(100*habit_completed/habit_opportunities):null,journal_count:logs.journal.filter(j=>j.day>=start&&j.day<=end).length};
}
function check(r:{error:{message:string}|null}){
 if(r.error)throw new Error('Database request failed. Check the connection and table permissions. '+r.error.message);
}
function db(){if(!supabase)throw new Error('Connect the Bolt database first.');return supabase}
async function rows<K extends Exclude<keyof Tables,'profiles'>>(table:K,uid:string){
 const list:Tables[K]['Row'][]=[];
 for(;;){
  const r=await db().from(table).select('*',{count:'exact'}).filter('user_id','eq',uid).order('created_at',{ascending:false}).order('id').range(list.length,list.length+499);
  check(r);const page=r.data as unknown as Tables[K]['Row'][];
  list.push(...page);if(!page.length||list.length>=(r.count??Infinity))return list;
 }
}
async function read(user:{id:string;email?:string;user_metadata:{display_name?:string}},full=false){
 const u=user.id;
 const [p,m,s,h,c,j]=await Promise.all([db().from('profiles').select('*').eq('id',u).maybeSingle(),rows('mood_entries',u),rows('sleep_entries',u),rows('habits',u),rows('habit_completions',u),rows('journal_entries',u)]);
 check(p);
 const account={id:u,email:user.email||'',name:p.data?.display_name||user.user_metadata.display_name||'Member'};
 if(full)return {account,profile:p.data,mood:m,sleep:s,habits:h,completions:c,journal:j,threads:await rows('assistant_threads',u),messages:await rows('assistant_messages',u),reports:await rows('wellness_reports',u)};
 const latest=<T extends {recorded_on:string}>(a:T[])=>a.filter((r,i)=>a.findIndex(x=>x.recorded_on===r.recorded_on)===i).sort((a,b)=>b.recorded_on.localeCompare(a.recorded_on));
 const logs:Logs={
 mood:latest(m).map(r=>{const mood=r.mood as Mood['mood'];return {...r,mood,day:r.recorded_on,emoji:moodMap[mood][1],factors:Array.isArray(r.factors)?r.factors.filter((x):x is string=>typeof x==='string'):[]}}),
 sleep:latest(s).map(r=>({...r,quality:r.quality as Sleep['quality'],day:r.recorded_on,hours:r.duration_minutes/60,bed_time:r.bed_time.slice(0,5),wake_time:r.wake_time.slice(0,5)})),
 habits:h.filter(x=>!x.is_archived).map(x=>({...x,day:localDay(new Date(x.created_at))})),
 completions:c.filter(x=>h.some(h=>h.id===x.habit_id&&!h.is_archived)).map(x=>({...x,day:x.completed_on})),
 journal:j.map(x=>({...x,day:localDay(new Date(x.created_at)),text:x.content}))};
 return {...logs,user:account,messages:[],week:report(logs,localDay(),7),month:report(logs,localDay(),30)} satisfies State;
}
type Input={day:string;name:string;note:string;factors:string[];mood:Mood['mood'];bed_time:string;wake_time:string;quality:Sleep['quality'];text:string;prompt:string;completed:boolean};
export function minutes(b:string,w:string){
 const n=(t:string)=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
 return (n(w)-n(b)+1440)%1440;
}
export async function api<T>(path:string,method='GET',body?:unknown):Promise<T>{
 const client=db(),u=(await client.auth.getSession()).data.session?.user;
 if(!u)throw new ApiError('Sign in again.',401);
 if(path.startsWith('/state?'))return await read(u) as T;
 if(path==='/export')return await read(u,true) as T;
 if(path==='/logout'){check(await client.auth.signOut({scope:'local'}));return undefined as T}
 const v=body as Input;
 if(path==='/profile'){
  const name=v.name.trim();if(!name)throw Error('Enter a name.');
  const r=await client.from('profiles').select('id').eq('id',u.id).maybeSingle();check(r);
  check(r.data?await client.from('profiles').update({display_name:name}).eq('id',u.id).select().single():await client.from('profiles').insert({display_name:name}).select().single());
 }else if(path==='/data'&&method==='DELETE'){
  for(const t of ['assistant_threads','wellness_reports','journal_entries','habits','sleep_entries','mood_entries'] as const){
   const r=await client.from(t).delete().eq('user_id',u.id);if(r.error)throw Error('Deletion interrupted. Some entries may already be deleted. Refresh and retry.');
  }
 }else if(path==='/mood'||path==='/sleep'){
  const table=path==='/mood'?'mood_entries':'sleep_entries';
  const r=await client.from(table).select('id').eq('user_id',u.id).eq('recorded_on',v.day).order('created_at',{ascending:false}).limit(1).maybeSingle();check(r);
  if(path==='/mood'){
   const a={recorded_on:v.day,mood:v.mood,score:moodMap[v.mood][0],note:v.note,factors:v.factors};
   check(r.data?await client.from('mood_entries').update(a).eq('id',r.data.id).select().single():await client.from('mood_entries').insert(a).select().single());
  }else{
   const a={recorded_on:v.day,bed_time:v.bed_time,wake_time:v.wake_time,duration_minutes:minutes(v.bed_time,v.wake_time),quality:v.quality};
   if(!a.duration_minutes)throw Error('Choose different bed and wake times.');
   check(r.data?await client.from('sleep_entries').update(a).eq('id',r.data.id).select().single():await client.from('sleep_entries').insert(a).select().single());
  }
 }else if(path==='/habits')check(await client.from('habits').insert({name:v.name.trim()}).select().single());
 else if(path.endsWith('/completion')){
  const habit_id=path.split('/')[2];
  check(v.completed?await client.from('habit_completions').insert({habit_id,completed_on:v.day}).select().single():await client.from('habit_completions').delete().eq('habit_id',habit_id).eq('user_id',u.id).eq('completed_on',v.day).select().single());
 }else if(path==='/journal')check(await client.from('journal_entries').insert({content:v.text.trim(),prompt:v.prompt}).select().single());
 else throw Error('Unknown action.');
 return undefined as T;
}
