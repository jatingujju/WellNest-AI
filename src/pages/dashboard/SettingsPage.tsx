import { useState } from 'react';
import { Bell, CheckCircle2, Globe, Lock, MoonStar, ShieldCheck, User } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { Link } from '@/router';

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 rounded-2xl bg-warm-50 p-4">
      <div>
        <p className="text-sm font-semibold text-navy-800">{label}</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
          checked ? 'bg-teal-500' : 'bg-ink-200'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${
            checked ? 'left-6' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPage() {
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex@example.com');
  const [timezone, setTimezone] = useState('GMT+00:00 — London');
  const [saved, setSaved] = useState(false);

  const [reminders, setReminders] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [quietHours, setQuietHours] = useState(true);

  return (
    <DashboardLayout
      title="Settings"
      subtitle="Your account and privacy preferences. This preview saves nothing permanently."
    >
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-5">
          <WidgetCard title="Profile">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint-400 font-display text-xl font-bold text-navy-800">
                A
              </span>
              <div>
                <p className="text-sm font-semibold text-navy-800">Demo profile</p>
                <p className="text-xs text-ink-500">Free plan · Preview account</p>
              </div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-navy-800">
                  <User className="h-3.5 w-3.5 text-ink-400" /> Name
                </label>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-navy-800">
                  <Globe className="h-3.5 w-3.5 text-ink-400" /> Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => {
                    setTimezone(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                >
                  {[
                    'GMT+00:00 — London',
                    'GMT+05:30 — Mumbai',
                    'GMT-05:00 — New York',
                    'GMT+10:00 — Sydney',
                  ].map((tz) => (
                    <option key={tz}>{tz}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-navy-800">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 px-4 py-3 text-sm text-ink-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <Button onClick={() => setSaved(true)}>
                {saved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Saved
                  </>
                ) : (
                  'Save changes'
                )}
              </Button>
              {saved && <p className="text-sm font-medium text-teal-600">Profile updated.</p>}
            </div>
          </WidgetCard>

          <WidgetCard title="Notifications">
            <div className="space-y-3">
              <Toggle
                checked={reminders}
                onChange={setReminders}
                label="Daily check-in reminder"
                description="A gentle nudge each morning to make your wellness check-in."
              />
              <Toggle
                checked={weeklyReport}
                onChange={setWeeklyReport}
                label="Weekly report"
                description="Your wellness summary arrives every Sunday evening."
              />
              <Toggle
                checked={quietHours}
                onChange={setQuietHours}
                label="Respect quiet hours"
                description="No notifications between 10 PM and 7 AM, ever."
              />
            </div>
          </WidgetCard>
        </div>

        <div className="space-y-5">
          <WidgetCard title="Privacy">
            <div className="space-y-3">
              {[
                {
                  icon: Lock,
                  title: 'Private journal',
                  text: 'Only you can read your entries.',
                },
                {
                  icon: ShieldCheck,
                  title: 'No data selling',
                  text: 'Your wellness data is never sold or shared for ads.',
                },
                {
                  icon: Bell,
                  title: 'You stay in control',
                  text: 'View, export or delete your entries anytime.',
                },
              ].map((p) => (
                <div key={p.title} className="flex items-start gap-3 rounded-2xl bg-warm-50 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-teal-600">
                    <p.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-800">{p.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-500">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/privacy"
              className="mt-4 inline-block text-sm font-semibold text-teal-600 hover:underline"
            >
              Read our Privacy Policy
            </Link>
          </WidgetCard>

          <WidgetCard title="Plan">
            <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-teal-700 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-mint-200">
                Current plan
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Free</p>
              <p className="mt-2 text-sm text-navy-100">
                You are on a demonstration account. Premium adds deeper insights and downloadable
                reports.
              </p>
              <div className="mt-4">
                <Button to="/pricing" variant="secondary" size="sm" className="w-full">
                  View plans
                </Button>
              </div>
            </div>
          </WidgetCard>

          <WidgetCard title="Wind-down">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50">
                <MoonStar className="h-5 w-5 text-navy-500" />
              </span>
              <p className="text-sm leading-relaxed text-ink-600">
                Reminder scheduled for <span className="font-semibold text-navy-800">9:30 PM</span>{' '}
                — time to put the phone down and rest.
              </p>
            </div>
          </WidgetCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
