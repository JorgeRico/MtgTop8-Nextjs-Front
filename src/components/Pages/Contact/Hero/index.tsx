'use client';

import { useTranslations } from 'next-intl';
import Hero from '@/components/Layout/Hero';
import { HeroInfoBadge } from '@/interfaces/utils/badge';

const ContactHero = () => {
  const t = useTranslations('contact');

    const badges: HeroInfoBadge[] = [
        {
            key   : 'format', 
            label : t('organizer_helpdesk'), 
            tone  : 'gold'
        },
    ];

    return (
        <>
            <Hero
                badges         = {badges}
                title          = {t('contact_title')}
                description    = {
                        t('contact_lead')
                }
            />
        </>
    );
};

export default ContactHero;
