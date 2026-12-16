'use client';

import {useTranslations} from 'next-intl';

const ContactHeader = () => {
  const t = useTranslations('contact');

  return (
    <>
      <header className="flex max-w-2xl flex-col gap-2">
        <div className="inline-flex items-center gap-2 self-start rounded-full bg-surface-container-high px-2.5 py-1 font-inter-bold text-size-11 font-bold uppercase leading-14 tracking-0-55 text-primary">
          <span className="size-1.5 shrink-0 rounded-full bg-primary"></span>
          {t('organizer_helpdesk')}
        </div>
        <h1 className="font-jakarta-bold text-headline-lg text-primary">
          {t('contact_title')}
        </h1>
        <p className="font-inter-regular text-base font-normal leading-6 text-mana-black">
          {t('contact_lead')}
        </p>
      </header>
    </>
  );
};

export default ContactHeader;
