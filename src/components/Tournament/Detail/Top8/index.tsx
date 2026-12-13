'use client';

import {useMemo, useRef, useState} from 'react';
import {useTranslations} from 'next-intl';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';
import GroupIcon from '@/components/Icons/Group';
import TrophyIcon from '@/components/Icons/Trophy';
import Spinner from '@/components/Spinner';
import Decklist from '@/components/Tournament/Detail/Top8/Decklist';
import {getAxiosEndpoint, replaceUrlIdParam} from '@/hooks/useApi';
import endpoints from '@/types/server/endpoints';
import {statsTypes} from '@/types/server/stats-types';
import {CardType} from '@/types/schemas/database/card';
import {PlayerType} from '@/types/schemas/database/player';
import {TournamentType} from '@/types/schemas/database/tournament';

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

interface TournamentTop8Props {
  hasLoaded: boolean;
  isLoading: boolean;
  players: PlayerType[];
  tournament: TournamentType;
}

const TournamentTop8 = ({
  hasLoaded,
  isLoading,
  players,
  tournament
}: TournamentTop8Props) => {
  const t = useTranslations('tournaments.detail');
  const tDeck = useTranslations('deck');
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerType | null>(null);
  const [deckCards, setDeckCards] = useState<CardType[]>([]);
  const [deckLoading, setDeckLoading] = useState(false);
  const [deckError, setDeckError] = useState(false);
  const requestRef = useRef(0);
  const deckCache = useRef<Map<number, CardType[]>>(new Map());

  const top8 = useMemo(
    () => [...players].sort((a, b) => a.position - b.position).slice(0, 8),
    [players]
  );
  const champion = top8[0];
  const isDeckOpen = selectedPlayer !== null;

  const closeDeck = (): void => {
    requestRef.current += 1;
    setSelectedPlayer(null);
    setDeckCards([]);
    setDeckLoading(false);
    setDeckError(false);
  };

  const openDeck = async (player: PlayerType): Promise<void> => {
    if (selectedPlayer?.id === player.id) {
      closeDeck();
      return;
    }

    const request = requestRef.current + 1;
    requestRef.current = request;

    setSelectedPlayer(player);
    setDeckError(false);

    if (!player.idDeck) {
      setDeckCards([]);
      setDeckLoading(false);
      setDeckError(true);
      return;
    }

    const cachedCards = deckCache.current.get(player.idDeck);
    if (cachedCards) {
      setDeckCards(cachedCards);
      setDeckLoading(false);
      return;
    }

    setDeckCards([]);
    setDeckLoading(true);

    try {
      const response = await getAxiosEndpoint<CardType[]>(
        replaceUrlIdParam(endpoints.API_DECK_CARDS, player.idDeck.toString())
      );

      if (request !== requestRef.current) return;

      deckCache.current.set(player.idDeck, response.data);
      setDeckCards(response.data);
    } catch (err) {
      if (request !== requestRef.current) return;
      console.log(err);
      setDeckError(true);
    } finally {
      if (request === requestRef.current) setDeckLoading(false);
    }
  };

  const exportDecklist = (player: PlayerType, cards: CardType[]): void => {
    const mainboard = cards.filter((card) => card.board === statsTypes.MD);
    const sideboard = cards.filter((card) => card.board === statsTypes.SB);
    const mainboardCount = mainboard.reduce((sum, card) => sum + card.num, 0);
    const sideboardCount = sideboard.reduce((sum, card) => sum + card.num, 0);
    const lines = [
      `${t('deck')}: ${player.deckName}`,
      `${t('player')}: ${player.name}`,
      '',
      `${tDeck('Maindeck')} (${mainboardCount})`,
      ...mainboard.map((card) => `${card.num} ${card.name}`)
    ];

    if (sideboard.length > 0) {
      lines.push(
        '',
        `${tDeck('Sideboard')} (${sideboardCount})`,
        ...sideboard.map((card) => `${card.num} ${card.name}`)
      );
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slugify(player.name)}-${slugify(player.deckName) || 'decklist'}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`flex flex-col transition-all duration-700 ease-in-out lg:flex-row ${
        isDeckOpen ? 'gap-0' : 'gap-space-lg'
      }`}
    >
      <div
        className={`flex shrink-0 flex-col justify-between gap-space-md overflow-hidden rounded-xl bg-surface-card transition-all duration-700 ease-in-out ${
          isDeckOpen
            ? 'pointer-events-none max-h-0 -translate-y-2 p-0 opacity-0 lg:max-h-none lg:w-0 lg:-translate-x-4'
            : 'max-h-[40rem] translate-y-0 p-space-md opacity-100 md:p-space-lg lg:w-1/3'
        }`}
      >
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase">
            <TrophyIcon className="size-[16px]" />
            <span>{t('top8_label')}</span>
          </div>

          {isLoading ? (
            <div className="flex min-h-32 items-center justify-center">
              <Spinner label={t('loading_top8')} />
            </div>
          ) : champion ? (
            <>
              <div className="flex items-center gap-3 pt-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container/20 text-primary">
                  <span className="material-symbols-outlined text-size-22">
                    emoji_events
                  </span>
                </span>
                <div className="min-w-0">
                  <span className="block text-body-sm text-mana-black">
                    {t('champion')}
                  </span>
                  <span className="block truncate font-headline-md text-headline-md text-mana-white">
                    {champion.name}
                  </span>
                  <span className="block truncate text-body-sm text-mana-blue">
                    {champion.deckName}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 text-body-sm">
                <div className="flex items-center gap-2">
                  <GroupIcon className="size-[18px] text-mana-green" />
                  <span className="text-mana-white">
                    {tournament.players} {t('players')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarMonthIcon className="size-[18px] text-mana-blue" />
                  <span className="text-mana-white">{tournament.date}</span>
                </div>
              </div>
            </>
          ) : hasLoaded ? (
            <div className="p-3 rounded bg-surface-base text-body-sm text-mana-black">
              {t('no_players')}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-space-sm rounded-xl bg-surface-card p-space-md transition-all duration-700 ease-in-out">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md text-mana-white tracking-tight">
            {t('top8')}
          </h2>
          {!isLoading && (
            <span className="text-xs text-mana-blue font-bold">
              {top8.length} {t('players')}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-space-sm">
          {isLoading ? (
            <div className="flex min-h-48 items-center justify-center">
              <Spinner label={t('loading_top8')} />
            </div>
          ) : (
            <>
              {top8.map((player, index) => {
                const isOpen = selectedPlayer?.id === player.id;

                return (
                  <div key={player.id}>
                    <button
                      aria-controls={`top8-deck-${player.id}`}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-space-sm rounded bg-surface-base p-3 text-left transition-colors hover:bg-surface-elevated"
                      onClick={() => openDeck(player)}
                      type="button"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-surface-elevated text-mana-white font-label-sm text-label-sm uppercase font-bold shrink-0">
                          #{player.position || index + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label-lg text-label-lg text-mana-white truncate">
                            {player.name}
                          </span>
                          <span className="block text-body-sm text-mana-black truncate">
                            {player.deckName}
                          </span>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-size-18 text-mana-black transition-colors group-hover:text-primary shrink-0">
                        {isOpen ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        className="mt-2 rounded-lg bg-surface-container-lowest p-3"
                        id={`top8-deck-${player.id}`}
                      >
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate font-label-sm text-label-sm uppercase text-on-surface-variant">
                            {player.deckName}
                          </span>
                          <div className="flex items-center gap-2">
                            {!deckLoading &&
                              !deckError &&
                              deckCards.length > 0 && (
                                <button
                                  aria-label={t('export_txt')}
                                  className="flex h-8 shrink-0 items-center gap-1.5 rounded bg-surface-container px-2.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
                                  onClick={() =>
                                    exportDecklist(player, deckCards)
                                  }
                                  type="button"
                                >
                                  <span className="material-symbols-outlined text-size-16">
                                    download
                                  </span>
                                  <span className="hidden sm:inline">
                                    {t('export_txt')}
                                  </span>
                                </button>
                              )}
                            <button
                              aria-label={t('close')}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-surface-container text-on-surface-variant transition-colors hover:text-on-surface"
                              onClick={closeDeck}
                              type="button"
                            >
                              <span className="material-symbols-outlined text-size-18">
                                close
                              </span>
                            </button>
                          </div>
                        </div>

                        {deckLoading && (
                          <div className="p-6 text-center font-body text-sm text-on-surface-variant">
                            {t('loading_decklist')}
                          </div>
                        )}

                        {!deckLoading && deckError && (
                          <div className="p-6 text-center font-body text-sm text-on-surface-variant">
                            {t('no_decklist')}
                          </div>
                        )}

                        {!deckLoading && !deckError && deckCards.length > 0 && (
                          <Decklist cards={deckCards} />
                        )}

                        {!deckLoading &&
                          !deckError &&
                          deckCards.length === 0 && (
                            <div className="p-6 text-center font-body text-sm text-on-surface-variant">
                              {t('no_decklist')}
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                );
              })}

              {hasLoaded && top8.length === 0 && (
                <div className="p-3 rounded bg-surface-base text-body-sm text-mana-black">
                  {t('no_players')}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TournamentTop8;
