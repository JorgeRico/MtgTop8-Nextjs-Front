'use client';

import {useTranslations} from 'next-intl';
import Error from '@/components/Icons/Error';
import {ContactErrorToastProps} from '@/interfaces/utils/forms';

const ContactErrorToast = ({visible}: ContactErrorToastProps) => {
  const t = useTranslations('contact');

  if (!visible) return null;

  return (
    <div
      className="mt-2 flex items-center gap-3 rounded-lg bg-surface-elevated p-3.5 text-on-surface"
      id="formErrorToast"
      role="alert"
    >
      <Error className="text-mana-red"></Error>
      <div className="flex flex-col gap-0.5">
        <span className="mb-1 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-02">
          {t('dispatch_error')}
        </span>
        <span className="font-inter-regular text-size-12 font-normal leading-4 text-mana-black">
          {t('dispatch_error_detail')}
        </span>
      </div>
    </div>
  );
};

export default ContactErrorToast;
