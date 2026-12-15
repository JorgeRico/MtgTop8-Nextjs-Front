'use client';

import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';

const ContactHeader = () => {
	const t       = useTranslations('contact');
	const tHeader = useTranslations('header');

	return (
		<>
			<Breadcrumb
				ariaLabel={t('breadcrumb')}
				items={[
					{href: '/', icon: 'home', label: tHeader('breadcrumb.home')},
					{label: t('contact_inquiries')}
				]}
			/>

			<header className="contact-header">
				<div className="contact-badge">
					<span className="contact-badge__dot"></span>
					{t('organizer_helpdesk')}
				</div>
				<h1 className="contact-title">{t('contact_title')}</h1>
				<p className="contact-lead">{t('contact_lead')}</p>
			</header>
		</>
	);
};

export default ContactHeader;