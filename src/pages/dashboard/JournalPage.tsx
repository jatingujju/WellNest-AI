import { useState } from 'react';
import { BookHeart, Quote, Search } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { demoJournalEntries as initialEntries } from '@/data/mockData';

const prompts = [
  'What gave you energy today?',
  'What is one thing you handled well this week?',
  'What would make tomorrow 1% better?',
  'What are you grateful for right now?',
  'What drained you today, and what restored you?',
];

const moodTagEmoji: Record<string, string> = { Great: '😄', Good: '🙂', Okay: '😐', Low: '😞' };

export function JournalPage() {
  const [entries, setEntries] = useState(initialEntries);
  const [draft, setDraft] = useState('');
  const [prompt, setPrompt] = useState(prompts[0]);
  const [query, setQuery] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);

  const shufflePrompt = () => {
    setPrompt((p) => {
      const next = prompts[(prompts.indexOf(p) + 1) % prompts.length];
      return next === p ? prompts[0] : next;
    });
  };

  const saveEntry = () => {
    const text = draft.trim();
    if (!text) return;
    setEntries((es) => [
      {
        id: Date.now(),
        date: 'Just now',
        title: text.length > 48 ? `${text.slice(0, 48)}…` : text,
        excerpt: text,
        mood: 'Good',
        prompt,
      },
      ...es,
    ]);
    setDraft('');
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2500);
  };

  const filtered = entries.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <DashboardLayout
      title="Private Journal"
      subtitle="A quiet space for your thoughts. Entries shown are demonstration data and stay private to you."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WidgetCard title="Today's entry">
            <div className="rounded-2xl bg-lavender-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-lavender-600">
                  <Quote className="h-3.5 w-3.5" /> Prompt
                </p>
                <button
                  type="button"
                  onClick={shufflePrompt}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-navy-800 shadow-soft transition-transform hover:scale-105"
                >
                  New prompt
                </button>
              </div>
              <p className="mt-2 text-sm font-medium text-navy-800">{prompt}</p>
            </div>

            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={6}
              placeholder="Write freely — this journal is private to you…"
              className="mt-4 w-full resize-none rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm leading-relaxed text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />

            <div className="mt-4 flex items-center gap-4">
              <Button onClick={saveEntry} disabled={!draft.trim()}>
                Save entry
              </Button>
              {savedFlash && <p className="text-sm font-medium text-teal-600">Entry saved privately.</p>}
            </div>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Your journal at a glance">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-warm-100 p-4">
                <p className="text-xs text-ink-400">Entries this month</p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy-800">18</p>
              </div>
              <div className="rounded-2xl bg-warm-100 p-4">
                <p className="text-xs text-ink-400">Current streak</p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy-800">6 days</p>
              </div>
            </div>
            <p className="mt-4 rounded-xl bg-mint-50 px-4 py-3 text-xs leading-relaxed text-ink-600">
              Journaling most evenings this month? Your entries mention “calm” twice as often on
              weeks you walked in the morning.
            </p>
          </WidgetCard>

          <div className="rounded-3xl bg-gradient-to-br from-navy-800 to-teal-700 p-6 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <BookHeart className="h-4 w-4 text-mint-300" /> Private by design
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-100">
              Your journal entries belong to you alone. They are never shared, never sold, and only
              used — with your account — to power your own insights.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <WidgetCard
          title="Past entries"
          action={
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search entries…"
                className="w-48 rounded-full border border-navy-800/10 bg-warm-50 py-2 pl-9 pr-4 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:w-56"
              />
            </div>
          }
        >
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-400">No entries match your search.</p>
          ) : (
            <div className="space-y-4">
              {filtered.map((e) => (
                <article
                  key={e.id}
                  className="rounded-2xl border border-navy-800/5 bg-warm-50 p-5 transition-shadow hover:shadow-soft"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-lg" title={e.mood}>
                      {moodTagEmoji[e.mood] ?? '🙂'}
                    </span>
                    <h3 className="text-sm font-semibold text-navy-800">{e.title}</h3>
                    <span className="ml-auto text-xs text-ink-400">{e.date}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{e.excerpt}</p>
                  <p className="mt-3 text-xs font-medium text-lavender-600">
                    Prompt: {e.prompt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </WidgetCard>
      </div>
    </DashboardLayout>
  );
}
