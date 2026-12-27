import type { Metadata } from 'next';
import { getPageMetadata } from '@/components/Seo';
import ContactClient from '@/components/Pages/Contact';

export async function generateMetadata(props: { params: Promise<{locale: string}>; }): Promise<Metadata> {
  return getPageMetadata(props, {namespace: 'contact', path: '/contact'});
}

export default function Contact() {
  	return <ContactClient />;
}