import { redirect } from 'react-router';
import type { Route } from './+types/crm';
import { requireAuth } from '@/lib/require-auth';
import { seo } from '@/lib/seo';
import { Dashboard } from '@/components/crm/dashboard';
export function clientLoader() { const user=requireAuth(); if(user.role!=='admin') throw redirect('/login'); return {}; }
clientLoader.hydrate=true as const;
export function HydrateFallback() { return <main className="crm"><p role="status">Loading your private workspace…</p></main>; }
export function meta({matches,location}:Route.MetaArgs) {return seo({matches,location},{title:'Client workspace | Panaramic CRM',description:'Private client and project management for Panaramic Stone & Paint.',noindex:true});}
export default function CRM() {return <Dashboard/>;}
