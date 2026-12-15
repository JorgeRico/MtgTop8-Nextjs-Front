'use client';

import { useTranslations } from 'next-intl';
import FormInput from '@/components/Forms/Input';
import FormTextArea from '@/components/Forms/TextArea';
import FormSelect from '@/components/Forms/Select';
import ContactSuccessToast from '@/components/Pages/Contact/SuccessToast';
import useContactForm from '@/hooks/useContactForm';

const ContactForm = () => {
	const t                                                      = useTranslations('contact');
	const { errors, fieldProps, handleSubmit, isSuccessVisible } = useContactForm();

	return (
		<div className="contact-card">
			<div className="contact-card__accent"></div>

			<form className="contact-form" noValidate onSubmit={handleSubmit}>
				<div className="contact-form__grid contact-form__grid--2">
					<FormInput
						error       = {errors.fullName}
						id          = "fullName"
						label       = {t('full_name')}
						name        = "fullName"
						placeholder = {t('player_name')}
						required
						type        = "text"
						{...fieldProps('fullName')}
					/>
					<FormInput
						error       = {errors.emailAddr}
						id          = "emailAddr"
						label       = {t('email_address')}
						name        = "emailAddr"
						placeholder = "your_contact_email@domain.com"
						required
						type        = "email"
						{...fieldProps('emailAddr')}
					/>
				</div>

				<div className="contact-form__grid contact-form__grid--2">
					<FormSelect
						defaultValue = ""
						error        = {errors.topicSelect}
						id           = "topicSelect"
						label        = {t('inquiry_topic')}
						name         = "topicSelect"
						required
						{...fieldProps('topicSelect')}
					>
						<option disabled value="">
							{t('select_category')}
						</option>
						<option value="standings">{t('topic_standings')}</option>
						<option value="registration">{t('topic_registration')}</option>
						<option value="decklist">{t('topic_decklist')}</option>
						<option value="feedback">{t('topic_feedback')}</option>
					</FormSelect>
					<FormSelect
						defaultValue = "general"
						error        = {errors.leagueSelect}
						id           = "leagueSelect"
						label        = {t('target_stage')}
						name         = "leagueSelect"
						{...fieldProps('leagueSelect')}
					>
						<option value="general">{t('stage_general')}</option>
						<option value="valles">{t('stage_valles')}</option>
						<option value="minoria">{t('stage_minoria')}</option>
						<option value="ingenio">{t('stage_ingenio')}</option>
					</FormSelect>
				</div>

				<FormTextArea
					error       = {errors.inquiryMessage}
					id          = "inquiryMessage"
					label       = {t('message_details')}
					name        = "inquiryMessage"
					placeholder = {t('message_placeholder')}
					required
					rows        = {5}
					{...fieldProps('inquiryMessage')}
				/>

				<div className="contact-submit-row">
					<button className="contact-submit" type="submit">
						<span>{t('send_message')}</span>
						<span className="material-symbols-outlined">arrow_forward</span>
					</button>
					<div className="contact-response">
						<span className="material-symbols-outlined">verified</span>
						<span>{t('response_time')}</span>
					</div>
				</div>

				<ContactSuccessToast visible={isSuccessVisible} />
			</form>
		</div>
	);
};

export default ContactForm;