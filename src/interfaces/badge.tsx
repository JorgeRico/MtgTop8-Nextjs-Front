import type { ReactNode } from 'react';
import { HeroInfoTone } from '@/types/constants/badge';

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

export interface HeroProps {
    badges         : HeroInfoBadge[];
    description?   : ReactNode;
    title          : ReactNode;
    titleSuffix?   : ReactNode;
    topRightBadges?: HeroInfoBadge[];
}