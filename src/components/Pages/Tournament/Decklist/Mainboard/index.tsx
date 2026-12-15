'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CardType } from '@/types/schemas/database/card';
import DeckSection from '@/components/Pages/Tournament/Decklist/DeckSection';
import StatsPanelModal from '@/components/Layout/Stats/Data/Modal';
import { DecklistProps, DeckSectionData } from '@/types/schemas/website/interfaces/deck';
import statsTypes from '@/types/server/stats-types';

const DecklistMainboard = ({cards}: DecklistProps) => {
	const t                           = useTranslations('deck');
	const [ cardModal, setCardModal ] = useState<{ src: string; name: string; } | null>(null);

	const openCardModal = (card: CardType): void => {
		if (!card.imgUrl) return;
		setCardModal({src: card.imgUrl, name: card.name});
	};

    const mainboardSections: DeckSectionData[] = [
		{
			id       : 'planeswalkers',
			label    : t('Planeswalkers'),
			cardType : statsTypes.PLANESWALKER
		},
		{
            id       : 'creatures', 
            label    : t('Creatures'), 
            cardType : statsTypes.CREATURE},
		{
            id       : 'instants', 
            label    : t('Instants'), 
            cardType : statsTypes.INSTANT},
		{
            id       : 'sorceries', 
            label    : t('Sorceries'), 
            cardType : statsTypes.SORCERY},
		{
            id       : 'artifacts', 
            label    : t('Artifacts'), 
            cardType : statsTypes.ARTIFACT},
		{
			id       : 'enchantments',
			label    : t('Enchantments'),
			cardType : statsTypes.ENCHANTMENT
		},
		{
            id       : 'lands', 
            label    : t('Lands'), 
            cardType : statsTypes.LAND
        }
	].map(({id, label, cardType}) => ({
		id,
		label,
		cards: cards.filter((card) => card.cardType === cardType)
	})).filter((section) => section.cards.length > 0);

	return (
		<>
            {mainboardSections.length > 0 && (
                <div className="columns-1 gap-4 md:columns-2 lg:col-span-3 lg:columns-3">
                    {mainboardSections.map((section) => (
                        <div className="mb-4 break-inside-avoid" key={section.id}>
                            <DeckSection onCardClick={openCardModal} section={section} />
                        </div>
                    ))}
                </div>
            )}
            <StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</>
	);
};

export default DecklistMainboard;