import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Mail, Lock, User, Sparkles } from 'lucide-react';
import { navigate } from '@/router';
import { Link } from '@/router';
import { Logo } from '@/components/layout/Logo';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-800 px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(700px 400px at 15% 15%, rgba(111,224,193,0.16), transparent 60%), radial-gradient(600px 400px at 85% 85%, rgba(232,221,245,0.12), transparent 60%)',
        }}
      />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo light />
        </div>
        <div className="rounded-4xl bg-white p-8 shadow-lift sm:p-10 animate-fade-up">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-navy-800"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <h1 className="text-2xl font-semibold text-navy-800 sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        {footer && <div className="mt-6 text-center text-sm text-navy-100">{footer}</div>}
      </div>
    </div>
  );
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-800">{label}</label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          minLength={6}
          className="w-full rounded-2xl border border-navy-800/10 bg-warm-50 py-3 pl-11 pr-11 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-400 hover:text-navy-800"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  label,
  type = 'text',
  icon,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  type?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-800">{label}</label>
      <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300">
            {icon ?? null}
          </span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          className={`w-full rounded-2xl border border-navy-800/10 bg-warm-50 py-3 pr-4 text-sm text-ink-800 placeholder:text-ink-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 ${
            icon ? 'pl-11' : 'pl-4'
          }`}
        />
      </div>
    </div>
  );
}

function SubmitButton({ label, state }: { label: string; state: 'idle' | 'sent' }) {
  return (
    <button
      type="submit"
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-navy-700 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:ring-offset-2"
    >
      {state === 'sent' ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-mint-400" /> Done — check your inbox
        </>
      ) : (
        <>
          {label} <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

export function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title="Create your free account"
      subtitle="Start your daily wellness practice today. No credit card needed — just two minutes a day."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-mint-300 hover:text-mint-200">
            Log in
          </Link>
        </>
      }
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          setTimeout(() => navigate('/dashboard'), 900);
        }}
      >
        <Input
          label="Your name"
          value={name}
          onChange={setName}
          placeholder="Alex Morgan"
          icon={<User className="h-4 w-4" />}
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
        />
        <PasswordInput label="Password" value={password} onChange={setPassword} placeholder="At least 6 characters" />
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-500">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
          <p>
            By creating an account you agree that WellNest AI is a wellness tool, not a medical
            service, and you accept our{' '}
            <Link to="/privacy" className="font-semibold text-teal-600 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <SubmitButton label="Create Account" state={sent ? 'sent' : 'idle'} />
        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-400">
          <Sparkles className="h-3.5 w-3.5 text-teal-500" />
          Phase 1 preview — no real account is created.
        </p>
      </form>
    </AuthShell>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue your wellness streak and see your latest patterns."
      footer={
        <>
          New to WellNest AI?{' '}
          <Link to="/signup" className="font-semibold text-mint-300 hover:text-mint-200">
            Create a free account
          </Link>
        </>
      }
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          setTimeout(() => navigate('/dashboard'), 900);
        }}
      >
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
        />
        <PasswordInput label="Password" value={password} onChange={setPassword} placeholder="Your password" />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-600">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-navy-800/20 text-teal-600 focus:ring-teal-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-teal-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        <SubmitButton label="Log In" state={sent ? 'sent' : 'idle'} />
        <p className="text-center text-xs text-ink-400">
          Phase 1 preview — any email and password will open the demo dashboard.
        </p>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email you signed up with and we will send you a link to choose a new password."
      footer={
        <>
          Remembered it after all?{' '}
          <Link to="/login" className="font-semibold text-mint-300 hover:text-mint-200">
            Back to login
          </Link>
        </>
      }
    >
      {sent ? (
        <div className="rounded-2xl border border-teal-500/20 bg-mint-50 p-5 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-teal-600" />
          <p className="mt-3 font-semibold text-navy-800">Reset link sent</p>
          <p className="mt-1 text-sm text-ink-600">
            If an account exists for <span className="font-medium">{email || 'your email'}</span>, a
            reset link is on its way. It can take a minute to arrive.
          </p>
          <Link
            to="/login"
            className="mt-4 inline-block text-sm font-semibold text-teal-600 hover:underline"
          >
            Return to login
          </Link>
        </div>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            icon={<Mail className="h-4 w-4" />}
          />
          <SubmitButton label="Send Reset Link" state="idle" />
          <p className="text-center text-xs text-ink-400">
            Phase 1 preview — no email is actually sent.
          </p>
        </form>
      )}
    </AuthShell>
  );
}
