import type { Route } from './+types/login';
import { seo } from '@/lib/seo';
import { LoginForm } from '@/components/login/login-form';
export function meta({matches,location}:Route.MetaArgs) { return seo({matches,location},{title:'Sign in | Panaramic CRM',description:'Private administrator sign-in for the Panaramic Stone & Paint client management workspace.',noindex:true}); }
export default function Login() { return <LoginForm/>; }
