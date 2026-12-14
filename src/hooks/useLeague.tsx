export const leagueId = (name: string): string => {
    const slug = name
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    return slug;
};

export const toTimestamp = (date: string): number => {
    const [day, month, year] = date.split('/').map(Number);

    if ([day, month, year].some(Number.isNaN)) {
        const parsed = Date.parse(date);
        return Number.isNaN(parsed) ? 0 : parsed;
    }

    return new Date(year < 100 ? 2000 + year : year, month - 1, day).getTime();
};