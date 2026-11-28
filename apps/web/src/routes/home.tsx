import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { brand } from '@/constants/brand';
import { Hero } from '@/components/home/hero';
import { Services } from '@/components/home/services';
import { Approach } from '@/components/home/approach';
import { Contact } from '@/components/home/contact';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'Panaramic Stone & Paint | Built with care', description: 'Stone masonry and professional interior and exterior painting for residential and commercial spaces. Talk to John about your next project.', image: brand.hero, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: brand.name }, { '@context': 'https://schema.org', '@type': 'Organization', name: brand.name, telephone: brand.tel, email: brand.email }] }); }
export default function HomePage() { return <main><Hero/><Services/><Approach/><Contact/></main>; }
