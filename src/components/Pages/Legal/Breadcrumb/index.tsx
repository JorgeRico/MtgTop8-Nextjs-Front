'use client';

import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';

const LegalBreadcrumb = () => {
	const t = useTranslations('legal');

	return (
        <Breadcrumb
            ariaLabel = {t('breadcrumb')}
            items     = {[
                {href: '/', icon: 'home', label: t('breadcrumb_home')},
                {label: t('breadcrumb')}
            ]}
        />
	);
};

export default LegalBreadcrumb;
