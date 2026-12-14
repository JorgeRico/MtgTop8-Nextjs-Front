import type { ReactNode } from 'react';

type HeroInfoTone = 'primary' | 'secondary' | 'surface' | 'muted';

export interface HeroInfoBadge {
    key      : string;
    label    : ReactNode;
    leading? : ReactNode;
    mono?    : boolean;
    tone?    : HeroInfoTone;
}

export interface HeroInfoProps {
    badges : HeroInfoBadge[];
}

export const toneClassNames: Record<HeroInfoTone, string> = {
    primary   : 'bg-surface-container-high text-primary',
    secondary : 'bg-surface-container-high text-secondary',
    surface   : 'bg-surface-container text-on-surface-variant',
    muted     : 'bg-surface-container-lowest text-on-surface-variant/70'
};