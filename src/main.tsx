import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { WellNestProvider } from '@/lib/store';
import { useAuth } from '@/auth/AuthProvider';
function SessionRoot(){
  const {user,loading}=useAuth();
  if(loading)return <p role="status">Checking your session…</p>;
  return <WellNestProvider key={user?.id||'guest'}><App/></WellNestProvider>
}
import App from './App.tsx';
import { AuthProvider } from '@/auth/AuthProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <SessionRoot />
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>
);
