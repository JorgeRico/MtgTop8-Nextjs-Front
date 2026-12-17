export type HeroInfoTone = 'primary' | 'secondary' | 'surface' | 'muted' | 'green';

export const toneClassNames: Record<HeroInfoTone, string> = {
    primary   : 'bg-surface-container-high text-primary',
    secondary : 'bg-surface-container-high text-secondary',
    surface   : 'bg-surface-container text-on-surface-variant',
    muted     : 'bg-surface-container-lowest text-on-surface-variant/70',
    green     : 'bg-surface-container-lowest text-mana-green-glow'
};