import DecklistComponent from "@/components/Pages/Decklist";
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { seo_tags } from '@/components/Seo';
import { baseUrl } from "@/types/server/baseUrl";

interface MetadataProps {
    params: Promise<{ locale: string }>
}

export async function generateMetadata({params,}: MetadataProps): Promise<Metadata> {
    const { locale }  = await params;
    const t           = await getTranslations({ locale, namespace: 'decklist' });
    const url         = `${baseUrl}/decklist`;
    const title       = t('title');
    const description = t('description');

    return seo_tags(title, description, url);
}

const Decklist = () => {
    return (
        <DecklistComponent />
    );
};

export default Decklist;