import type { ReactNode } from 'react';
import { HeroInfoTone } from '@/types/schemas/website/constants/badge';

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