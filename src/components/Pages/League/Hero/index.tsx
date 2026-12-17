'use client';

import Hero from '@/components/Layout/Hero';
import { HeroInfoBadge } from '@/interfaces/badge';
import { LeagueDetailProps } from '@/interfaces/league';
import { useTranslations } from 'next-intl';
import { leagueId } from '@/hooks/useLeague';
import { getFormat } from '@/hooks/useCommon';

const LeagueHero = ({ league }: LeagueDetailProps) => {
    const t       = useTranslations('league.detail');
    const tLeague = useTranslations('league');
    
    const venue      = league.locationName || league.location;
    const leagueName = league.name;
    const year       = league.year;
    const format     = getFormat(league.isLegacy);
    const isCurrent  = league.current;

    const statusBadge: HeroInfoBadge = {
        key     : 'status',
        label   : isCurrent ? t('active_circuit') : t('archived_league'),
        leading : (
            <span className={`h-1.5 w-1.5 rounded-full ${isCurrent ? 'animate-pulse bg-mana-green-glow' : 'bg-primary'}`} />
        ),
        tone    : isCurrent ? 'green' : 'primary'
    };

    const badges: HeroInfoBadge[] = [
        {
            key   : 'format', 
            label : format, 
            tone  : 'secondary'
        },
        {
            key   : 'season', 
            label : `${t('season')} ${year}`, 
            tone  : 'secondary'
        },
        ...(venue ? [{key: 'venue', label: venue, tone: 'muted' as const}] : []),
    ];

    return (
        <Hero
            badges         = {badges}
            description    = {tLeague('Description')}
            title          = {leagueName}
            titleSuffix    = {
                <span className="font-mono text-size-11 font-label tracking-wider text-on-surface-variant/70">
                    #{leagueId(leagueName)}
                </span>
            }
            topRightBadges = {[statusBadge]}
        />
    );
};

export default LeagueHero;