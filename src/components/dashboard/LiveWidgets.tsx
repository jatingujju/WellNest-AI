import { formatDay, type Daily } from '@/lib/api';

export const fieldClass = 'w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20';

export function ErrorText({ message }: { message: string }) {
  return message ? <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">{message}</p> : null;
}

export function Empty({ text }: { text: string }) {
  return <p className="rounded-2xl bg-warm-50 p-4 text-sm text-ink-500">{text}</p>;
}

const series = {
  mood: { label: 'Mood / 5', max: 5, color: '#32ad8f' },
  sleep: { label: 'Sleep hours', max: 24, color: '#5d8ba8' },
  habits: { label: 'Habits %', max: 100, color: '#987bbf' },
};

export function LiveChart({ data, keys = ['mood', 'sleep', 'habits'] }: { data: Daily[]; keys?: (keyof typeof series)[] }) {
  if (!data.some(d => keys.some(k => d[k] !== null))) return <Empty text="No records in this date range yet." />;
  return <div>
    <div className="overflow-x-auto">
      <div className="flex h-44 items-end gap-2" style={{ minWidth: Math.max(data.length * 40, 250) }}>
        {data.map(d => <div key={d.day} className="flex h-full flex-1 flex-col justify-end">
          <div className="flex h-full items-end justify-center gap-1">
            {keys.map(k => d[k] === null
              ? <span key={k} className="w-2.5 text-center text-xs text-ink-400" title={series[k].label + ': no data'}>·</span>
              : <div key={k} className="w-2.5 rounded-t-md" style={{ height: (d[k]! / series[k].max) * 100 + '%', background: series[k].color }} title={series[k].label + ': ' + d[k]} />)}
          </div>
          <p className="mt-2 whitespace-nowrap text-center text-[10px] text-ink-500">{formatDay(d.day)}</p>
        </div>)}
      </div>
    </div>
    <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink-600">
      {keys.map(k => <span key={k} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{background: series[k].color}} />{series[k].label}</span>)}
      <span>Missing entries shown as dots.</span>
    </div>
  </div>;
}
