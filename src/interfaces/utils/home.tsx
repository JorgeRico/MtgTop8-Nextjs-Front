import { Stat } from '@/types/constants/website/stats';

export interface HomeStatsProps {
    isLoading       : boolean;
    stats           : Stat[];
    selectedStat    : number | null;
    setSelectedStat : (selectedStat: number | null) => void;
}

export interface HomeStatsItemProps {
    stat  : Stat;
    index : number;
}