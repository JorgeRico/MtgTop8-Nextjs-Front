'use client';

import type {ReactNode} from 'react';

type HeroInfoTone = 'primary' | 'secondary' | 'surface' | 'muted';

export interface HeroInfoBadge {
  key: string;
  label: ReactNode;
  leading?: ReactNode;
  mono?: boolean;
  tone?: HeroInfoTone;
}

export interface HeroInfoStat {
  key: string;
  label: ReactNode;
  value: ReactNode;
  highlight?: boolean;
}

interface HeroInfoProps {
  badges: HeroInfoBadge[];
  description?: ReactNode;
  title: ReactNode;
  titleSuffix?: ReactNode;
}

const toneClassNames: Record<HeroInfoTone, string> = {
  primary: 'bg-surface-container-high text-primary',
  secondary: 'bg-surface-container-high text-secondary',
  surface: 'bg-surface-container text-on-surface-variant',
  muted: 'bg-surface-container-lowest text-on-surface-variant/70'
};

const HeroInfo = ({
  badges,
  description,
  title,
  titleSuffix
}: HeroInfoProps) => (
  <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
    <div className="max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {badges.map(({key, label, leading, mono = false, tone = 'surface'}) => (
          <span
            className={[
              'rounded-full px-2.5 py-1 text-size-10 font-label font-bold uppercase tracking-wider',
              leading ? 'flex items-center gap-1' : '',
              mono ? 'font-mono' : '',
              toneClassNames[tone]
            ]
              .filter(Boolean)
              .join(' ')}
            key={key}
          >
            {leading}
            {label}
          </span>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {titleSuffix}
        </div>
        {description && (
          <p className="font-body text-sm leading-relaxed text-on-surface-variant sm:text-base">
            {description}
          </p>
        )}
      </div>
    </div>
  </div>
);

export default HeroInfo;
