'use client';

import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';

const ContactBreadcrumb = () => {
	const t       = useTranslations('contact');
	const tHeader = useTranslations('header');

	return (
		<>
			<Breadcrumb
				ariaLabel = {t('breadcrumb')}
				items     = {[
					{
                        href  : '/', 
                        icon  : 'home', 
                        label : tHeader('breadcrumb.home')
                    },
					{
                        label : t('contact_inquiries')
                    }
				]}
			/>
		</>
	);
};

export default ContactBreadcrumb;