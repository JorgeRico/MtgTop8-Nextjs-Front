'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {PdfType} from '@/types/schemas/website/pdf';
import {
  Format,
  SAMPLE_MAINBOARD,
  SAMPLE_SIDEBOARD
} from '@/fakeData/fakeDecklistData';

const EMPTY_DECKLIST: PdfType = {
  name: '',
  surname: '',
  event: '',
  deckName: '',
  mainboard: '',
  sideboard: ''
};

const countCards = (block: string): number => {
  return block
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .reduce((total, line) => {
      const match = line.match(/^(\d+)\s+(.+)$/);
      return match ? total + parseInt(match[1], 10) : total;
    }, 0);
};

const useDecklistForm = () => {
  const t = useTranslations('decklist');
  const [toSend, setToSend] = useState<PdfType>(EMPTY_DECKLIST);
  const [format, setFormat] = useState<Format>('Legacy');
  const [playerId, setPlayerId] = useState<string>('');

  const mainboardCount = countCards(toSend.mainboard);
  const sideboardCount = countCards(toSend.sideboard);
  const isMainboardValid = mainboardCount >= 60;
  const isSideboardValid = sideboardCount === 0 || sideboardCount <= 15;
  const fullName = `${toSend.name} ${toSend.surname}`.trim();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setToSend({...toSend, [e.target.name]: e.target.value});
  };

  const loadSample = () => {
    setToSend({
      name: t('sample_name'),
      surname: t('sample_surname'),
      event: 'Lliga Catalana de Legacy 2026',
      deckName: t('sample_deck'),
      mainboard: SAMPLE_MAINBOARD,
      sideboard: SAMPLE_SIDEBOARD
    });
    setPlayerId('CAT-88402');
  };

  const resetFields = () => {
    setToSend(EMPTY_DECKLIST);
    setPlayerId('');
    setFormat('Legacy');
  };

  const copyPlaintext = async () => {
    const text = [
      `${toSend.name} ${toSend.surname}`.trim(),
      toSend.event,
      toSend.deckName,
      '',
      t('mainboard_label'),
      toSend.mainboard,
      '',
      t('sideboard_label'),
      toSend.sideboard
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.log('Clipboard unavailable');
    }
  };

  return {
    copyPlaintext,
    format,
    fullName,
    handleChange,
    isMainboardValid,
    isSideboardValid,
    loadSample,
    mainboardCount,
    playerId,
    resetFields,
    setFormat,
    setPlayerId,
    sideboardCount,
    toSend
  };
};

export default useDecklistForm;
