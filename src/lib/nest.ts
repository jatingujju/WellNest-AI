import type { State } from './api';
type Model={availability:()=>Promise<string>;create:()=>Promise<{prompt:(text:string)=>Promise<string>;destroy:()=>void}>};
const model=(globalThis as unknown as {LanguageModel?:Model}).LanguageModel;
export async function ready(){try{return await model?.availability()==='available'}catch{return false}}
export async function answer(data:State,q:string,optIn:boolean){
 if(/suicid|kill myself|end my life|hurt myself|self[- ]?harm|want to die|can't go on|cannot go on|harm myself|overdose/i.test(q))return {mode:'safety',text:'I’m sorry you’re going through this. If you might act on these thoughts or have already hurt yourself, call local emergency services now or go to the nearest emergency department. Ask someone you trust to stay with you. This app cannot contact help for you.'};
 if(/diagnos|medicat|treatment|dosage|prescri|symptom/i.test(q))return {mode:'safety',text:'I can summarize entries only. For medical questions, talk to a qualified clinician. For immediate danger, contact local emergency services.'};
 const r=/month|30 days/i.test(q)?data.month:data.week;
 const done=data.habits.filter(h=>data.completions.some(c=>c.habit_id===h.id&&c.day>=r.start&&c.day<=r.end));
 const scores=r.daily.flatMap(d=>d.mood===null?[]:[d.mood]);
 const parts={
 mood:scores.length?'Mood averaged '+r.mood_average?.toFixed(1)+'/5 across '+scores.length+(scores.length===1?' check-in. One entry cannot show a trend.':' check-ins. First score '+scores[0]+', latest '+scores[scores.length-1]+'.'):'No mood entries.',
 sleep:r.sleep_count?'Sleep averaged '+r.sleep_average?.toFixed(1)+' hours over '+r.sleep_count+(r.sleep_count===1?' recorded night.':' recorded nights.'):'No sleep logs.',
 habits:r.habit_opportunities?'Habit check-offs completed '+r.habit_completed+' of '+r.habit_opportunities+' ('+r.habit_percent+'%).'+(done.length?' Completed at least once — '+done.map(h=>h.name).join(', ')+'.':''):'No habits scheduled.',
 journal:'Journal entries recorded — '+r.journal_count+'.'
 };
 let topic=/sleep|night|slept/i.test(q)?'sleep':/mood|feel/i.test(q)?'mood':/habit|streak/i.test(q)?'habits':/journal|wrote/i.test(q)?'journal':'report';
 let mode='rules';
 if(model&&optIn){
  try{
   const session=await model.create();
   try{
    const result=(await session.prompt('Classify this text. Reply with exactly one word: mood, sleep, habits, journal, report. Text: '+JSON.stringify(q))).trim().toLowerCase();
    if(['mood','sleep','habits','journal','report'].includes(result)){topic=result;mode='browser'}
   }finally{session.destroy()}
  }catch{mode='rules'}
 }
 return {mode,text:r.start+' to '+r.end+'\n'+(topic==='report'?Object.values(parts).join('\n'):parts[topic as keyof typeof parts])};
}
