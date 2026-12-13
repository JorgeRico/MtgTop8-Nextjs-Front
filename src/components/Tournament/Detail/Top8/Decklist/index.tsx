'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import StatsPanelModal from '@/components/Stats/data/modal';
import statsTypes from '@/types/server/stats-types';
import {CardType} from '@/types/schemas/database/card';

interface DecklistProps {
  cards: CardType[];
}

interface DeckSectionData {
  id: string;
  label: string;
  accent: string;
  cards: CardType[];
}

interface DeckSectionProps {
  section: DeckSectionData;
  onCardClick: (card: CardType) => void;
}

const DeckSection = ({section, onCardClick}: DeckSectionProps) => {
  const total = section.cards.reduce((sum, card) => sum + card.num, 0);

  return (
    <section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
      <header className="flex items-center justify-between border-b border-outline-variant/15 bg-surface-container-low/40 px-5 py-3">
        <h3 className="flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
          <span className={`h-2 w-2 rounded-full ${section.accent}`} />
          {section.label}
        </h3>
        <span className="rounded-full bg-surface-elevated px-2 py-0.5 font-label-sm text-label-sm text-mana-black">
          {total}
        </span>
      </header>

      <div className="divide-y divide-outline-variant/10">
        {section.cards.map((card, index) => (
          <div
            className="flex items-center gap-3 px-5 transition-colors hover:bg-surface-container-low"
            key={`${section.id}-${card.id}-${index}`}
          >
            {card.imgUrl ? (
              <button
                className="min-w-0 flex-1 truncate text-left font-label-lg text-label-lg text-mana-white underline-offset-2 transition-colors hover:text-mana-blue hover:underline"
                onClick={() => onCardClick(card)}
                title={card.name}
                type="button"
              >
                {card.name}
              </button>
            ) : (
              <span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
                {card.name}
              </span>
            )}
            <span className="shrink-0 font-label-lg text-label-lg text-mana-black">
              {card.num}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

const Decklist = ({cards}: DecklistProps) => {
  const t = useTranslations('deck');
  const [cardModal, setCardModal] = useState<{
    src: string;
    name: string;
  } | null>(null);

  const openCardModal = (card: CardType): void => {
    if (!card.imgUrl) return;
    setCardModal({src: card.imgUrl, name: card.name});
  };

  const mainboard = cards.filter((card) => card.board === statsTypes.MD);
  const sideboard = cards.filter((card) => card.board === statsTypes.SB);

  const mainboardSections: DeckSectionData[] = [
    {
      id: 'planeswalkers',
      label: t('Planeswalkers'),
      cardType: statsTypes.PLANESWALKER
    },
    {id: 'creatures', label: t('Creatures'), cardType: statsTypes.CREATURE},
    {id: 'instants', label: t('Instants'), cardType: statsTypes.INSTANT},
    {id: 'sorceries', label: t('Sorceries'), cardType: statsTypes.SORCERY},
    {id: 'artifacts', label: t('Artifacts'), cardType: statsTypes.ARTIFACT},
    {
      id: 'enchantments',
      label: t('Enchantments'),
      cardType: statsTypes.ENCHANTMENT
    },
    {id: 'lands', label: t('Lands'), cardType: statsTypes.LAND}
  ]
    .map(({id, label, cardType}) => ({
      id,
      label,
      accent: 'bg-mana-blue',
      cards: mainboard.filter((card) => card.cardType === cardType)
    }))
    .filter((section) => section.cards.length > 0);

  const sideboardSection: DeckSectionData | null =
    sideboard.length > 0
      ? {
          id: 'sideboard',
          label: t('Sideboard'),
          accent: 'bg-mana-green',
          cards: sideboard
        }
      : null;

  if (mainboardSections.length === 0 && !sideboardSection) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:items-start">
        {mainboardSections.length > 0 && (
          <div className="columns-1 gap-4 md:columns-2 lg:col-span-3 lg:columns-3">
            {mainboardSections.map((section) => (
              <div className="mb-4 break-inside-avoid" key={section.id}>
                <DeckSection onCardClick={openCardModal} section={section} />
              </div>
            ))}
          </div>
        )}

        {sideboardSection && (
          <div className="lg:col-span-1">
            <DeckSection
              onCardClick={openCardModal}
              section={sideboardSection}
            />
          </div>
        )}
      </div>

      <StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
    </>
  );
};

export default Decklist;
