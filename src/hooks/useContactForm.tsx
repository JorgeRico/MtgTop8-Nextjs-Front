'use client';

import {useEffect, useRef, useState} from 'react';
import {useTranslations} from 'next-intl';
import emailjs from '@emailjs/browser';

export type ContactFieldName =
  | 'fullName'
  | 'emailAddr'
  | 'topicSelect'
  | 'inquiryMessage'
  | 'leagueSelect';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VALIDATED_FIELDS: ContactFieldName[] = [
  'fullName',
  'emailAddr',
  'topicSelect',
  'inquiryMessage'
];

const useContactForm = () => {
  const t = useTranslations('contact');
  const [errors, setErrors] = useState<
    Partial<Record<ContactFieldName, string>>
  >({});
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const [isErrorVisible, setIsErrorVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  const hideToastAfter = (setVisible: (visible: boolean) => void) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setVisible(false);
    }, 7000);
  };

  const validate = (
    field: ContactFieldName,
    value: string
  ): string | undefined => {
    const trimmed = value.trim();

    switch (field) {
      case 'fullName':
        if (!trimmed) return t('error_name_required');
        if (trimmed.length < 2) return t('error_name_short');
        return undefined;
      case 'emailAddr':
        if (!trimmed) return t('error_email_required');
        if (!EMAIL_PATTERN.test(trimmed)) return t('error_email_invalid');
        return undefined;
      case 'topicSelect':
        if (!trimmed) return t('error_topic_required');
        return undefined;
      case 'inquiryMessage':
        if (!trimmed) return t('error_message_required');
        if (trimmed.length < 10) return t('error_message_short');
        return undefined;
      case 'leagueSelect':
        return undefined;
    }
  };

  const handleFieldChange = (field: ContactFieldName, value: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const message = validate(field, value);
      const next = {...prev};
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const fieldProps = (field: ContactFieldName) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => handleFieldChange(field, event.target.value)
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const nextErrors: Partial<Record<ContactFieldName, string>> = {};

    VALIDATED_FIELDS.forEach((field) => {
      const message = validate(field, String(data.get(field) ?? ''));
      if (message) nextErrors[field] = message;
    });

    setErrors(nextErrors);

    const firstInvalid = VALIDATED_FIELDS.find((field) => nextErrors[field]);

    if (firstInvalid) {
      const element = form.elements.namedItem(firstInvalid);
      if (element instanceof HTMLElement) {
        element.focus();
        element.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      return;
    }

    const name = String(data.get('fullName') ?? '').trim();
    const emailAddr = String(data.get('emailAddr') ?? '').trim();
    const topicSelect = String(data.get('topicSelect') ?? '').trim();
    const leagueSelect = String(data.get('leagueSelect') ?? '').trim();
    const inquiryMessage = String(data.get('inquiryMessage') ?? '').trim();

    const selectedLabel = (field: string, fallback: string) => {
      const element = form.elements.namedItem(field);
      return element instanceof HTMLSelectElement
        ? element.selectedOptions[0]?.textContent?.trim() || fallback
        : fallback;
    };

    const toSend = {
      name,
      message: [
        `${t('email_address')}: ${emailAddr}`,
        `${t('inquiry_topic')}: ${selectedLabel('topicSelect', topicSelect)}`,
        `${t('target_stage')}: ${selectedLabel('leagueSelect', leagueSelect)}`,
        `${t('message_details')}: ${inquiryMessage}`
      ].join('\n'),
      reply_to: emailAddr
    };

    setIsErrorVisible(false);
    setIsSubmitting(true);

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_MAIL_SERVICE_ID ?? '',
        process.env.NEXT_PUBLIC_MAIL_TEMPLATE ?? '',
        toSend,
        process.env.NEXT_PUBLIC_MAIL_PUBLIC_ID ?? ''
      );
      setIsSuccessVisible(true);
      form.reset();
      hideToastAfter(setIsSuccessVisible);
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setIsErrorVisible(true);
      hideToastAfter(setIsErrorVisible);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    errors,
    fieldProps,
    handleSubmit,
    isErrorVisible,
    isSubmitting,
    isSuccessVisible
  };
};

export default useContactForm;
