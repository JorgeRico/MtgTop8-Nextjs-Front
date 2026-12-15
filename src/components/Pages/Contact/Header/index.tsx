'use client';

import { useTranslations } from 'next-intl';

const ContactHeader = () => {
	const t       = useTranslations('contact');

	return (
		<>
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