import type { ReactNode } from 'react';
import { HeroInfoTone } from '@/types/constants/website/badge';

export interface HeroInfoBadge {
    key      : string;
    label?   : ReactNode;
    leading? : ReactNode;
    mono?    : boolean;
    tone?    : HeroInfoTone;
    node?    : ReactNode;
}

export interface HeroInfoProps {
    badges    : HeroInfoBadge[];
    className?: string;
}

export interface HeroProps {
    badges         : HeroInfoBadge[];
    description?   : ReactNode;
    title          : ReactNode;
    titleSuffix?   : ReactNode;
    topRightBadges?: HeroInfoBadge[];
    shareTitle?    : string;
    shareUrl?      : string;
}