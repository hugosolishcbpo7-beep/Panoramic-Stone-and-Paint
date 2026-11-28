import type { Route } from './+types/privacy';
import { seo } from '@/lib/seo';
import { brand } from '@/constants/brand';
import { PrivacyContent } from '@/components/privacy/privacy-content';
export function meta({matches,location}:Route.MetaArgs) {return seo({matches,location},{title:'Privacy & project enquiries | Panaramic',description:'Learn how Panaramic Stone & Paint uses your project enquiry, protects client information, and handles requests to access or delete your details.',image:brand.hero});}
export default function Privacy() {return <PrivacyContent/>;}
