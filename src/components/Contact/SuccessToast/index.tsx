'use client';

import { useTranslations } from 'next-intl';

interface ContactSuccessToastProps {
	visible: boolean;
}

const ContactSuccessToast = ({visible}: ContactSuccessToastProps) => {
	const t = useTranslations('contact');

	if (!visible) return null;

	return (
		<div className="contact-toast" id="formSuccessToast">
			<span className="material-symbols-outlined">check_circle</span>
			<div className="contact-toast__copy">
				<span className="contact-toast__title">{t('dispatch_success')}</span>
				<span className="contact-toast__detail">{t('dispatch_detail')}</span>
			</div>
		</div>
	);
};

export default ContactSuccessToast;
