'use client';

import { useTranslations } from 'next-intl';
import Hero from '@/components/Layout/Hero';
import { HeroInfoBadge } from '@/interfaces/utils/badge';

const LegalHero = () => {
	const t = useTranslations('legal');

	const badges: HeroInfoBadge[] = [
		{ key: 'notice', label: t('badge'), tone: 'gold' }
	];

	return (
        <Hero
            badges      = {badges}
            description = {t('description')}
            title       = {t('title')}
        />
	);
};

export default LegalHero;
