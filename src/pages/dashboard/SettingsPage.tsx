import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { WidgetCard } from '@/components/dashboard/WidgetCard';
import { Button } from '@/components/ui/Button';
import { ErrorText, fieldClass } from '@/components/dashboard/LiveWidgets';
import { useWellNest,useAccountData,useAction } from '@/lib/store';
import { api,downloadJson,localDay } from '@/lib/api';
import { Link } from '@/router';

export function SettingsPage(){
  const data=useAccountData(),store=useWellNest(),action=useAction();
  const [name,setName]=useState(data.user.name),[notice,setNotice]=useState(''),[confirm,setConfirm]=useState<'data'|null>(null);
  return <DashboardLayout title="Settings" subtitle="Your account and wellness records.">
    <div className="grid gap-5 xl:grid-cols-3">
      <div className="space-y-5 xl:col-span-2"><WidgetCard title="Profile"><form onSubmit={e=>{e.preventDefault();void action.run(async()=>{await store.mutate('/profile','PATCH',{name});setNotice('Profile updated.');});}} className="space-y-4">
        <label className="block text-sm font-medium">Name<input className={fieldClass+' mt-2'} value={name} maxLength={80} onChange={e=>setName(e.target.value)} required/></label>
        <label className="block text-sm font-medium">Email<input className={fieldClass+' mt-2'} value={data.user.email} readOnly/></label>
        <Button type="submit" disabled={action.busy||!name.trim()}>Save changes</Button>{notice&&<p role="status" className="text-sm text-teal-600">{notice}</p>}
      </form></WidgetCard>
      <WidgetCard title="Privacy and data controls"><div className="space-y-4">
        <p className="text-sm text-ink-600">Export your account's records or permanently delete them from the active database. Your sign-in account is retained.</p>
        <div className="flex flex-wrap gap-3"><Button variant="secondary" disabled={action.busy} onClick={()=>void action.run(async()=>downloadJson('wellnest-data-'+localDay()+'.json',await api('/export')))}>Export my data</Button><Button variant="danger" disabled={action.busy} onClick={()=>setConfirm('data')}>Delete all records</Button></div>
        {confirm&&<div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4"><p className="text-sm text-red-800">Permanently delete all your wellness records? This cannot be undone.</p><div className="mt-3 flex gap-2"><Button size="sm" variant="danger" disabled={action.busy} onClick={()=>void action.run(async()=>{await store.mutate('/data','DELETE');setConfirm(null);setNotice('All wellness records deleted.');})}>Confirm deletion</Button><Button size="sm" variant="secondary" onClick={()=>setConfirm(null)} disabled={action.busy}>Cancel</Button></div></div>}
        <ErrorText message={action.error}/><Link to="/privacy" className="text-sm font-semibold text-teal-600">Read privacy information</Link>
      </div></WidgetCard></div>
      <div className="space-y-5"><WidgetCard title="Plan"><div className="rounded-2xl bg-navy-800 p-5 text-white"><p className="font-display text-xl font-semibold">Free beta</p><p className="mt-2 text-sm text-navy-100">Trackers and reports are available without payment. Subscriptions and reminders are future features.</p></div></WidgetCard><WidgetCard title="Reminders"><p className="text-sm text-ink-600">Automatic email and push notifications are not configured in this version.</p></WidgetCard></div>
    </div>
  </DashboardLayout>;
}
