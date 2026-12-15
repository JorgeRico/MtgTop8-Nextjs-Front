import DecklistComponent from '@/components/Pages/Decklist';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/components/Seo';

export async function generateMetadata(props: { params: Promise<{locale: string}>; }): Promise<Metadata> {
  	return getPageMetadata(props, {namespace: 'decklist', path: '/decklist'});
}

const Decklist = () => {
  	return <DecklistComponent />;
};

export default Decklist;