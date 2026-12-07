import type { WeeklyPoint } from '@/data/mockData';

const seriesConfig = {
  mood: { label: 'Mood (1-5)', color: '#6FE0C1', max: 5 },
  sleep: { label: 'Sleep score', color: '#B0DBD5', max: 100 },
  habits: { label: 'Habit completion %', color: '#8AA9C4', max: 100 },
} as const;

export type SeriesKey = keyof typeof seriesConfig;

export function WeeklyChart({ data, series }: { data: WeeklyPoint[]; series: SeriesKey[] }) {
  const keys = series.length > 0 ? series : (['mood', 'sleep', 'habits'] as SeriesKey[]);

  return (
    <div>
      <div className="flex items-end gap-2 sm:gap-4" style={{ height: 160 }}>
        {data.map((d) => (
          <div key={d.label} className="flex h-full flex-1 flex-col justify-end">
            <div className="flex h-full items-end justify-center gap-1 sm:gap-1.5">
              {keys.map((k) => {
                const cfg = seriesConfig[k];
                const pct = k === 'mood' ? (d.mood / cfg.max) * 100 : d[k];
                return (
                  <div
                    key={k}
                    className="w-2.5 rounded-full transition-all duration-300 hover:opacity-80 sm:w-3"
                    style={{ height: `${Math.max(pct, 6)}%`, backgroundColor: cfg.color }}
                    title={`${cfg.label}: ${k === 'mood' ? d.mood : d[k]}`}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] font-medium text-ink-400">{d.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-navy-800/5 pt-4">
        {keys.map((k) => (
          <span key={k} className="flex items-center gap-2 text-xs font-medium text-ink-600">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: seriesConfig[k].color }}
            />
            {seriesConfig[k].label}
          </span>
        ))}
      </div>
    </div>
  );
}
