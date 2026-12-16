'use client';

import {useTranslations} from 'next-intl';
import {platformData, Platform} from '@/types/constants/social';
import Link from 'next/link';
import OpenInNew from '@/components/Icons/OpenInNew';

const Social = () => {
  const t = useTranslations('contact');

  return (
    <div className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-surface-card p-6 shadow-card-soft md:p-8">
      <h2 className="flex items-center gap-2 font-jakarta-semibold text-size-18 font-semibold leading-6 text-arcane-gold">
        <span className="material-symbols-outlined text-size-20 text-arcane-gold">
          hub
        </span>
        {t('official_channels')}
      </h2>

      <div className="flex flex-col gap-2.5">
        {Object.keys(platformData).map((platform) => {
          const data = platformData[platform as Platform];

          return (
            <Link
              key={platform}
              className="group flex items-center justify-between gap-3 rounded-lg bg-surface-base p-3 text-inherit no-underline transition-all duration-160 ease-contact hover:-translate-y-0.5 hover:bg-surface-elevated hover:shadow-social-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mana-white"
              href={data.href}
              rel="noreferrer"
              target="_blank"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                  style={{background: data.bg, color: data.fg}}
                >
                  <span className="material-symbols-outlined text-size-20">
                    {data.icon}
                  </span>
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-24 text-mana-white transition-colors duration-160 ease-contact group-hover:text-mana-blue">
                    {t(data.labelKey)}
                  </span>
                  <span className="font-inter-regular text-size-12 font-normal leading-4 text-mana-black">
                    {t(data.detailKey)}
                  </span>
                </span>
              </span>
              <OpenInNew className="material-symbols-outlined text-size-18 text-mana-black transition-colors duration-160 ease-contact group-hover:text-mana-white"></OpenInNew>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Social;
