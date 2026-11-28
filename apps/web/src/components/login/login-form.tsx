import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { pocketbaseClient } from '@/lib/pocketbase-client';
export function LoginForm() {
 const auth = useAuth(); const navigate = useNavigate(); const [resetMode,setResetMode] = useState(false);
 const form = useFormSubmission({ resetOnSuccess:false, submit:async(values) => {
 if(resetMode) { await pocketbaseClient.collection('users').requestPasswordReset(String(values.email)); return; }
 const result = await auth.login(String(values.email),String(values.password));
 if(result.record.role !== 'admin') { auth.logout(); throw new Error('Admin access required'); }
 navigate('/crm');
 } });
 function toggleReset() {setResetMode(!resetMode);form.reset();}
 return <main className="auth-page"><section className="auth-panel"><p className="eyebrow">PANARAMIC / PRIVATE WORKSPACE</p><h1>{resetMode?'Let’s get you back in.':'Welcome back.'}</h1><p>{resetMode?'Enter your account email. We’ll send a secure password reset link.':'Sign in to manage your clients, enquiries, and project pipeline.'}</p>{auth.isLoading ? <p role="status">Checking your session…</p> : auth.isAuthed && auth.user?.role === 'admin' ? <><button className="button dark-button" onClick={()=>navigate('/crm')}>Open client CRM</button><button className="text-button" onClick={auth.logout}>Sign out</button></> : <form onSubmit={form.onSubmit}><input {...form.honeypotProps}/><label>Email address<input name="email" type="email" required autoComplete="username"/></label>{!resetMode && <label>Password<input name="password" type="password" required autoComplete="current-password"/></label>}<button className="button dark-button" disabled={form.isSubmitting}>{form.isSubmitting?'Please wait…':resetMode?'Send reset link':'Sign in'}</button>{form.isError && <p className="form-error" role="alert">{resetMode?'The reset request could not be sent. Please try again.':'Sign-in failed. Check your email, password, and administrator access.'}</p>}{resetMode && form.isSuccess && <p className="form-success" role="status">If an account exists, a password reset link has been sent to your email.</p>}<button type="button" className="text-button" onClick={toggleReset}>{resetMode?'Back to sign in':'Forgot password?'}</button></form>}<p>Access is private. Ask the website owner to provision your administrator account.</p></section></main>;
}
