'use client';

import  { HeroInfoBadge, toneClassNames } from '@/types/schemas/website/badge';

interface HeroInfoProps {
    badges : HeroInfoBadge[];
}

const HeroBadges = ({ badges }: HeroInfoProps) => (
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
);

export default HeroBadges;
