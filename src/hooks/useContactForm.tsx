'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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

    setIsSuccessVisible(true);
    setTimeout(() => {
      setIsSuccessVisible(false);
    }, 7000);
  };

  return {
    errors,
    fieldProps,
    handleSubmit,
    isSuccessVisible
  };
};

export default useContactForm;
