import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { navigate } from '@/router';
import { Link } from '@/router';
import { Logo } from '@/components/layout/Logo';
import { useAuth } from '@/auth/AuthProvider';
import { useAction } from '@/lib/store';
import { ErrorText } from '@/components/dashboard/LiveWidgets';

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
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy-800">{label}</label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          minLength={8}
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
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy-800">{label}</label>
      <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300">
            {icon ?? null}
          </span>
        <input
          id={id}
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

function AccountForm({ signup }: { signup: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth=useAuth();
  const [notice,setNotice]=useState('');
  const action = useAction();
  return <AuthShell
    title={signup ? 'Create your free account' : 'Welcome back'}
    subtitle={signup ? 'Create an account in WellNest using your email.' : 'Log in to see your recorded wellness patterns.'}
    footer={signup ? <>Already have an account? <Link to="/login" className="font-semibold text-mint-300">Log in</Link></> : <>New to WellNest AI? <Link to="/signup" className="font-semibold text-mint-300">Create an account</Link></>}
  >
    <form className="space-y-5" onSubmit={e => {
      e.preventDefault();
      void action.run(async () => {
        setNotice('');
        if(signup && (!name.trim() || password.length<8)) throw Error('Enter a name and at least eight password characters.');
        if(signup){
          const r=await auth.signUp(name,email,password);
          if(r.error)throw Error(r.error);
          if(r.needsConfirmation){setNotice('Check your email to confirm your account, then sign in.');return}
        }else{
          const r=await auth.signIn(email,password);
          if(r.error)throw Error(r.error);
        }
        navigate('/dashboard');
      });
    }}>
      {signup && <Input label="Your name" value={name} onChange={setName} placeholder="Your name" icon={<User className="h-4 w-4" />} />}
      <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} />
      <PasswordInput label="Password" value={password} onChange={setPassword} placeholder="At least 8 characters" />
      {signup && <p className="text-xs text-ink-600">Read the <Link to="/privacy" className="font-semibold text-teal-600">privacy information</Link> before creating your account.</p>}
      {!signup && <Link to="/forgot-password" className="text-sm font-medium text-teal-600 hover:underline">Forgot password?</Link>}
      <button disabled={action.busy} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-700 disabled:opacity-50">
        {action.busy ? 'Please wait…' : signup ? 'Create account' : 'Log in'} <ArrowRight className="h-4 w-4" />
      </button>
      {notice&&<p role="status">{notice}</p>}<ErrorText message={action.error} />
    </form>
  </AuthShell>;
}

export function SignUpPage() { return <AccountForm signup />; }
export function LoginPage() { return <AccountForm signup={false} />; }
function Recovery({reset}:{reset:boolean}){
 const auth=useAuth(),action=useAction();
 const [value,setValue]=useState(''),[notice,setNotice]=useState('');
 return <AuthShell title={reset?'New password':'Password recovery'} subtitle={reset?'Choose at least eight characters.':'Enter your sign-in email.'} footer={<Link to="/login" className="text-mint-300">Back to login</Link>}>
 <form className="space-y-4" onSubmit={e=>{e.preventDefault();void action.run(async()=>{
 if(reset&&value.length<8)throw Error('Use at least eight characters.');
 const r=reset?await auth.updatePassword(value):await auth.resetPassword(value);
 if(r.error)throw Error(r.error);
 setValue('');setNotice(reset?'Password changed.':'If the account exists, check your email for a reset link.');
 })}}>
 <input className="w-full rounded-xl border p-3" required type={reset?'password':'email'} aria-label={reset?'New password':'Email'} value={value} onChange={e=>setValue(e.target.value)}/>
 <button className="rounded-full bg-navy-800 px-5 py-3 text-white" disabled={action.busy}>{reset?'Update password':'Send reset link'}</button>
 <p role="status">{notice}</p><ErrorText message={action.error}/></form></AuthShell>
}
export function ForgotPasswordPage(){return <Recovery reset={false}/>}
export function ResetPage(){return <Recovery reset/>}
