import HomeComponent from '@/components/Pages/Home';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/components/Seo';

export async function generateMetadata(props: { params: Promise<{locale: string}>; }): Promise<Metadata> {
  	return getPageMetadata(props, {namespace: 'home'});
}

const Home = () => {
  	return <HomeComponent />;
};

export default Home;