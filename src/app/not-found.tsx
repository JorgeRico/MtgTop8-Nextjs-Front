import NotFoundComponent from '@/app/_not-found';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/components/Seo';

export async function generateMetadata(props: { params: Promise<{locale: string}>; }): Promise<Metadata> {
    return getPageMetadata(props, {namespace: 'not-found'});
}

const NotFound = () => {
    return (
        <NotFoundComponent></NotFoundComponent>
    );
}

export default NotFound;