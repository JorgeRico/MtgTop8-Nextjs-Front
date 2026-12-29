'use client';

import {useTranslations} from 'next-intl';
import FormInput from '@/components/Forms/Input';
import FormTextArea from '@/components/Forms/Textarea';
import FormSelect from '@/components/Forms/Select';
import ContactErrorToast from '@/components/Pages/Contact/ErrorToast';
import ContactSuccessToast from '@/components/Pages/Contact/SuccessToast';
import useContactForm from '@/hooks/useContactForm';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';
import Verified from '@/components/Icons/Verified';

const ContactForm = () => {
    const t = useTranslations('contact');
    const {
        errors,
        fieldProps,
        handleSubmit,
        isErrorVisible,
        isSubmitting,
        isSuccessVisible
    } = useContactForm();

    return (
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-surface-card p-5 shadow-card-soft sm:p-6 md:p-8">
            <form className="flex flex-col gap-6" noValidate onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:mb-4 sm:grid-cols-2 sm:gap-10">
                    <FormInput
                        error={errors.fullName}
                        id="fullName"
                        label={t('full_name')}
                        name="fullName"
                        placeholder={t('player_name')}
                        required
                        type="text"
                        {...fieldProps('fullName')}
                    />
                    <FormInput
                        error={errors.emailAddr}
                        id="emailAddr"
                        label={t('email_address')}
                        name="emailAddr"
                        placeholder="your_contact_email@domain.com"
                        required
                        type="email"
                        {...fieldProps('emailAddr')}
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:mb-4 sm:grid-cols-2 sm:gap-10">
                    <FormSelect
                        defaultValue=""
                        error={errors.topicSelect}
                        id="topicSelect"
                        label={t('inquiry_topic')}
                        name="topicSelect"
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
                        defaultValue="general"
                        error={errors.leagueSelect}
                        id="leagueSelect"
                        label={t('target_stage')}
                        name="leagueSelect"
                        {...fieldProps('leagueSelect')}
                    >
                        <option value="general">{t('stage_general')}</option>
                        <option value="valles">{t('stage_valles')}</option>
                        <option value="minoria">{t('stage_minoria')}</option>
                        <option value="ingenio">{t('stage_ingenio')}</option>
                    </FormSelect>
                </div>

                <FormTextArea
                    error={errors.inquiryMessage}
                    id="inquiryMessage"
                    label={t('message_details')}
                    name="inquiryMessage"
                    placeholder={t('message_placeholder')}
                    required
                    rows={5}
                    {...fieldProps('inquiryMessage')}
                />

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <button
                        className="group flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-primary-container px-4 py-3.5 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-24 whitespace-nowrap text-mana-white hover:border-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto border border-darkgray/50"
                        disabled={isSubmitting}
                        type="submit"
                    >
                        {isSubmitting && <ButtonSpinner />}
                        <span>{isSubmitting ? t('sending_message') : t('send_message')}</span>
                    </button>
                    <div className="contact-response-strong flex items-center gap-2 font-inter-regular text-size-12 font-normal leading-4 text-on-surface">
                        <Verified className="text-mana-green"></Verified>
                        <span>{t('response_time')}</span>
                    </div>
                </div>

                <ContactErrorToast visible={isErrorVisible} />
                <ContactSuccessToast visible={isSuccessVisible} />
            </form>
        </div>
    );
};

export default ContactForm;