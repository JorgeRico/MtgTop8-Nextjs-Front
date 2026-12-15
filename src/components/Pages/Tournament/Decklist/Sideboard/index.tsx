'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CardType } from '@/types/schemas/database/card';
import DeckSection from '@/components/Pages/Tournament/Decklist/DeckSection';
import StatsPanelModal from '@/components/Layout/Stats/Data/Modal';
import { DecklistProps, DeckSectionData } from '@/types/schemas/website/interfaces/deck';

const DecklistSideboard = ({cards}: DecklistProps) => {
	const t                           = useTranslations('deck');
	const [ cardModal, setCardModal ] = useState<{ src: string; name: string; } | null>(null);

	const openCardModal = (card: CardType): void => {
		if (!card.imgUrl) return;
		setCardModal({src: card.imgUrl, name: card.name});
	};

	const sideboardSection: DeckSectionData | null = cards.length > 0 ? {
        id    : 'sideboard',
        label : t('Sideboard'),
        cards : cards
    } : null;

	return (
		<>
            {sideboardSection && (
                <div className="lg:col-span-1">
                    <DeckSection
                        onCardClick={openCardModal}
                        section={sideboardSection}
                    />
                </div>
            )}
            <StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</>
	);
};

export default DecklistSideboard;