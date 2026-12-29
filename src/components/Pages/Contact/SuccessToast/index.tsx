'use client';

import { useTranslations } from 'next-intl';
import CheckCircle from '@/components/Icons/CheckCircle';
import { ContactSuccessToastProps } from '@/interfaces/utils/forms';

const ContactSuccessToast = ({visible}: ContactSuccessToastProps) => {
  const t = useTranslations('contact');

  if (!visible) return null;

  return (
    <div
      className="mt-2 flex items-center gap-3 rounded-lg border border-mana-green/40 bg-mana-green/15 p-3.5 text-on-surface"
      id="formSuccessToast"
      role="status"
    >
      <CheckCircle className="size-5 text-mana-green"></CheckCircle>
      <div className="flex flex-col gap-0.5">
        <span className="mb-1 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-02 text-mana-green">
          {t('dispatch_success')}
        </span>
        <span className="font-inter-regular text-size-12 font-normal leading-4 text-on-surface">
          {t('dispatch_detail')}
        </span>
      </div>
    </div>
  );
};

export default ContactSuccessToast;
