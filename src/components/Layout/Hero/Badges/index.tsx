'use client';

import { HeroInfoProps } from '@/interfaces/utils/badge';
import { toneClassNames } from '@/types/constants/website/badge';

const HeroBadges = ({ badges, className = 'flex flex-wrap items-center gap-2' }: HeroInfoProps) => (
    <div className={className}>
        {badges.map(({key, label, leading, mono = false, tone = 'surface', node}) => (
            node ? (
                <span key={key} className="inline-flex shrink-0">
                    {node}
                </span>
            ) : (
                <span
                    className={[
                        'rounded-full px-3 py-1 text-size-10 font-label font-bold uppercase tracking-wider gap-2',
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
            )
        ))}
    </div>
);

export default HeroBadges;