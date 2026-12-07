import { useEffect, useRef, useState } from 'react';
import { Bot, Info, Send, Sparkles } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { demoChatMessages as seedMessages, type ChatMessage } from '@/data/mockData';

const cannedReplies = [
  'Looking at your week, your mood averaged higher on mornings after a walk. Could you protect that habit on busier days too?',
  'Your sleep has been steadiest on nights you wind down before 11pm. A consistent evening routine might be worth keeping.',
  'You have checked off your habits 80% of the time this week — that is steady progress, not a streak to break.',
  'Your journal entries mention “calm” more often on weeks with outdoor time. Your patterns are pointing in a clear direction.',
];

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(seedMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = () => {
    const text = input.trim();
    if (!text || typing) return;
    setMessages((ms) => [...ms, { id: Date.now(), from: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((ms) => [
        ...ms,
        {
          id: Date.now() + 1,
          from: 'assistant',
          text: cannedReplies[Math.floor(Math.random() * cannedReplies.length)],
        },
      ]);
      setTyping(false);
    }, 1400);
  };

  return (
    <DashboardLayout
      title="AI Wellness Assistant"
      subtitle="A reflective companion powered by your own demo patterns."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="flex min-h-[560px] flex-col rounded-3xl bg-white p-6 shadow-soft xl:col-span-2">
          <div className="mb-4 flex items-center gap-3 border-b border-navy-800/5 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-800 to-teal-700">
              <Sparkles className="h-5 w-5 text-mint-300" />
            </span>
            <div>
              <p className="text-sm font-semibold text-navy-800">Nest</p>
              <p className="text-xs text-ink-400">Your wellness companion · always on</p>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((m) =>
              m.from === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[80%] rounded-2xl rounded-br-md bg-navy-800 px-4 py-3 text-sm leading-relaxed text-white">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint-100">
                    <Bot className="h-4 w-4 text-teal-600" />
                  </span>
                  <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-warm-100 px-4 py-3 text-sm leading-relaxed text-ink-700">
                    {m.text}
                  </p>
                </div>
              )
            )}
            {typing && (
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint-100">
                  <Bot className="h-4 w-4 text-teal-600" />
                </span>
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-warm-100 px-4 py-3.5">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-ink-300" />
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-ink-300 [animation-delay:0.3s]" />
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-ink-300 [animation-delay:0.6s]" />
                </span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="mt-4 flex gap-3 border-t border-navy-800/5 pt-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about your patterns, or just check in…"
              className="flex-1 rounded-full border border-navy-800/10 bg-warm-50 px-5 py-3 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            <button
              type="button"
              onClick={send}
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-800 text-white transition-all duration-200 hover:bg-navy-700 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Try asking">
            <div className="space-y-2.5">
              {[
                'How is my mood trending?',
                'What helps me sleep better?',
                'Which habit helps me most?',
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setInput(s)}
                  className="w-full rounded-2xl bg-warm-100 px-4 py-3 text-left text-sm font-medium text-navy-800 transition-colors hover:bg-mint-50"
                >
                  “{s}”
                </button>
              ))}
            </div>
          </WidgetCard>

          <div className="rounded-3xl border border-lavender-200 bg-lavender-50 p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-navy-800">
              <Info className="h-4 w-4 text-lavender-600" /> What Nest can and cannot do
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-600">
              <li>Nest reflects your own logged patterns and offers general wellness encouragement.</li>
              <li>Nest cannot diagnose conditions, recommend medicines, or replace professional care.</li>
              <li>If you are struggling, please reach out to a qualified professional.</li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
