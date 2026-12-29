import type { Metadata } from 'next';
import { getPageMetadata } from '@/components/Seo';
import LegalComponent from '@/components/Pages/Legal';

export async function generateMetadata(props: { params: Promise<{locale: string}>; }): Promise<Metadata> {
	return getPageMetadata(props, {namespace: 'legal', path: '/legal'});
}

const Legal = () => {
	return <LegalComponent />;
};

export default Legal;
