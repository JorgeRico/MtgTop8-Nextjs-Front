"use client";

import ButtonSpinner from '@/components/Icons/ButtonSpinner';
import { PLACEHOLDER_STATS } from '@/hooks/useStats';
import { HomeStatsProps, HomeStatsItemProps } from '@/interfaces/utils/home';

const Stats = ({isLoading, stats, selectedStat, setSelectedStat}: HomeStatsProps) => {

    const Item = ({stat, index}: HomeStatsItemProps) => {
        const isSelected = selectedStat === index;

        return (
            <button
                className    = {`flex h-28 flex-col items-center justify-start rounded-lg border bg-surface-container p-3 text-center text-slate-50 shadow-hairline transition-stats-card duration-150 hover:-translate-y-0.5 hover:border-peach-35 hover:bg-surface-card-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary last:min-w-33.5 motion-reduce:transition-none max-1120:min-w-0 max-1120:flex-1 max-1120:last:min-w-0 max-sm:min-h-20.5 max-sm:p-3 max-sm:last:min-h-20.5 ${isSelected ? "-translate-y-0.5 border-peach-35 bg-surface-card-hover" : "border-transparent"}`}
                key          = {stat.label}
                type         = "button"
                aria-pressed = {isSelected}
                aria-label   = {`${stat.label}`}
                disabled     = {isLoading}
                onClick      = {() => setSelectedStat(isSelected ? null : index)}
            >
                <span className="max-w-20 text-size-11 font-bold uppercase leading-pip tracking-0-55 text-slate-400 font-inter-bold">{stat.label}</span>
                <span className="flex min-h-6 w-full items-center justify-center gap-1.5 whitespace-nowrap pt-1">
                    <span className="mt-3 flex items-center justify-center text-xl font-bold leading-6 tracking-tight-02 text-cyan-400 font-inter-bold">
                        {isLoading ? (
                            <ButtonSpinner className="size-6" />
                        ) : (
                            stat.value
                        )}
                    </span>
                </span>
            </button>
        );
    }

    return (
        <>
            {(isLoading ? PLACEHOLDER_STATS : stats).map((stat, index) => (
                <Item
                    key   = {index}
                    stat  = {stat}
                    index = {index}
                />
            ))}
        </>
    );
}

export default Stats;