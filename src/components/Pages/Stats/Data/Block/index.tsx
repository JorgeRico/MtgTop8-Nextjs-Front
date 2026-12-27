'use client';

import { useTranslations } from 'next-intl';
import { StatBlockProps } from '@/interfaces/stats';
import InfoIcon from '@/components/Icons/Info';
import { placeholderItems } from '@/fakeData/fakeCardStats';

const SectionBlock = ( {section, config, setCardModal} : StatBlockProps ) => {
    const t = useTranslations('tournaments.detail');

    return (
        <>
            <div className="mt-5 mb-3 divide-y divide-outline-variant/10">
                {!section || section.isLoading ? (
                    <div className="blink blured">
                        {placeholderItems.map((item, index) => (
                            <div
                                className="flex items-center gap-3 py-2 px-5 transition-colors mb-1"
                                key={`${config.id}-placeholder-${index}`}
                            >
                                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-container text-body-sm text-mana-black">
                                    {index + 1}
                                </span>
                                <span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
                                    {item.name}
                                </span>
                                <span className="shrink-0 font-label-lg text-label-lg text-mana-black">
                                    {item.num}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        {section.items.map((item, index) => (
                            <div
                                className="flex items-center gap-3 px-5 mb-1 transition-colors hover:bg-surface-container-low"
                                key={`${config.id}-${item.name}-${index}`}
                            >
                                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-container text-body-sm text-mana-black">
                                    {index + 1}
                                </span>
                                {item.imgUrl ? (
                                    <button
                                        data-card-preview-trigger = "true"
                                        className="min-w-0 flex-1 truncate text-left font-label-lg text-label-lg text-mana-white underline-offset-2 transition-colors hover:text-mana-blue hover:underline"
                                        onClick={() =>
                                            setCardModal({
                                                src   : item.imgUrl ?? '',
                                                name  : item.name,
                                                num   : item.num,
                                                label : config.label,
                                                accent: config.accent
                                            })
                                        }
                                        title={item.name}
                                        type="button"
                                    >
                                        {item.name}
                                    </button>
                                ) : (
                                    <span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
                                        {item.name}
                                    </span>
                                )}
                                <span className="shrink-0 font-label-lg text-label-lg text-mana-black">
                                    {item.num}
                                </span>
                            </div>
                        ))}

                        {section.items.length === 0 && (
                            <div className="flex items-center gap-2 px-5 py-6 text-body-sm text-mana-black">
                                <InfoIcon className="icon-18 shrink-0" />
                                {t('no_stats')}
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default SectionBlock;
