'use client';

import {useState} from 'react';
import {degrees, PDFDocument, PDFFont, PDFPage, StandardFonts} from 'pdf-lib';
import downloadjs from 'downloadjs';
import {useTranslations} from 'next-intl';
import {
  PdfCardType,
  PdfItemType,
  PdfType,
  PdfValuesType
} from '@/types/schemas/website/pdf';

const LINE = 18;
const CARD_GAP = 43;
const FONT_SIZE = 12;
const BASIC_LANDS = ['swamp', 'plains', 'mountain', 'forest', 'island'];

const cardsList = (
  cards: string
): {items: PdfCardType[]; hasError: boolean} => {
  const cardsSplitted = cards.split('\n');
  const items: PdfCardType[] = [];
  let hasError = false;

  cardsSplitted.forEach((item) => {
    const line = item.trim();
    if (line === '') return;

    const match = line.match(/^(\d+)\s+(.+)$/);
    if (!match) {
      hasError = true;
      return;
    }

    items.push({num: match[1], card: match[2]});
  });

  return {items, hasError};
};

const getMaindeck = (
  cards: PdfCardType[],
  values: PdfValuesType,
  firstPage: PDFPage,
  fontFamily: PDFFont
): void => {
  const top = 214.5;
  const maindeckY = values.height / 2 + top;

  cards.forEach((item, index) => {
    if (item != null) {
      firstPage.drawText(item.num, {
        x: values.leftColumn,
        y: maindeckY - index * LINE,
        size: FONT_SIZE,
        font: fontFamily
      });
      firstPage.drawText(item.card, {
        x: values.leftColumn + CARD_GAP,
        y: maindeckY - index * LINE,
        size: FONT_SIZE,
        font: fontFamily
      });
    }
  });
};

const getSideboard = (
  cards: PdfCardType[],
  values: PdfValuesType,
  firstPage: PDFPage,
  fontFamily: PDFFont
): void => {
  const sideBoardY = values.height / 2 - 38;

  cards.forEach((item, index) => {
    if (item != null) {
      firstPage.drawText(item.num, {
        x: values.rightColumn,
        y: sideBoardY - index * LINE,
        size: FONT_SIZE,
        font: fontFamily
      });
      firstPage.drawText(item.card, {
        x: values.rightColumn + CARD_GAP,
        y: sideBoardY - index * LINE,
        size: FONT_SIZE,
        font: fontFamily
      });
    }
  });
};

const numberOfCards = (
  totalMainboard: number,
  totalSideboard: number,
  firstPage: PDFPage,
  fontFamily: PDFFont,
  values: PdfValuesType
): void => {
  firstPage.drawText(totalMainboard.toString(), {
    x: values.rightColumn - 83,
    y: 27,
    size: 18,
    font: fontFamily
  });
  firstPage.drawText(totalSideboard.toString(), {
    x: values.width - 70,
    y: 81,
    size: 17,
    font: fontFamily
  });
};

const useDecklistPdf = () => {
  const errors = useTranslations('errors');
  const [showButton, setShowButton] = useState<boolean>(true);
  const [showError, setShowError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const showDeckError = (key: string): void => {
    setShowError(true);
    setErrorMessage(errors(`forms.${key}`));
    setTimeout(() => {
      setShowButton(true);
    }, 2000);
    setTimeout(() => {
      setShowError(false);
    }, 2000);
  };

  const description = (
    item: PdfItemType,
    firstPage: PDFPage,
    fontFamily: PDFFont,
    values: PdfValuesType
  ): boolean => {
    if (!item.name || item.name.trim() === '') {
      showDeckError('Incorrect form - Name is required');
      return false;
    }

    if (!item.surname || item.surname.trim() === '') {
      showDeckError('Incorrect form - Surname is required');
      return false;
    }

    if (!item.deckName || item.deckName.trim() === '') {
      showDeckError('Incorrect form - Deck name is required');
      return false;
    }

    const xTop = 42;
    firstPage.drawText(item.name, {
      x: xTop,
      y: 250,
      size: FONT_SIZE,
      font: fontFamily,
      rotate: degrees(90)
    });
    firstPage.drawText(item.surname, {
      x: xTop,
      y: 70,
      size: FONT_SIZE,
      font: fontFamily,
      rotate: degrees(90)
    });

    const xMove = 70;
    firstPage.drawText(item.deckName, {
      x: values.rightColumn + xMove,
      y: values.height - 95,
      size: FONT_SIZE,
      font: fontFamily
    });
    firstPage.drawText(item.event, {
      x: values.rightColumn + xMove,
      y: values.height - 70,
      size: FONT_SIZE,
      font: fontFamily
    });

    return true;
  };

  const buildDecklist = (
    maindeck: string,
    sideboard: string,
    firstPage: PDFPage,
    fontFamily: PDFFont,
    values: PdfValuesType
  ): boolean => {
    let hasError = false;

    const maindeckResult = cardsList(maindeck);
    const sideboardResult = cardsList(sideboard);
    const maindeckCards = maindeckResult.items;
    const sideboardCards = sideboardResult.items;
    const totalMainboard = maindeckCards.reduce(
      (total, card) => total + parseInt(card.num, 10),
      0
    );
    const totalSideboard = sideboardCards.reduce(
      (total, card) => total + parseInt(card.num, 10),
      0
    );

    if (maindeckResult.hasError || sideboardResult.hasError) {
      showDeckError('Incorrect form - card incorrect format');
      hasError = true;
    }

    if (maindeckCards.length === 0 || totalMainboard === 0) {
      showDeckError('Incorrect maindeck - No cards found');
      hasError = true;
    } else if (totalMainboard < 40) {
      showDeckError('Incorrect maindeck - Minimum 40 cards required');
      hasError = true;
    }

    if (totalSideboard > 15) {
      showDeckError('Incorrect sideboard - Maximum 15 cards');
      hasError = true;
    }

    const cardCounts: Record<string, number> = {};

    [...maindeckCards, ...sideboardCards].forEach((item) => {
      const card = item.card.trim().toLowerCase();
      const copies = parseInt(item.num, 10);

      if (BASIC_LANDS.includes(card) || !card || Number.isNaN(copies)) return;
      cardCounts[card] = (cardCounts[card] || 0) + copies;
    });

    if (Object.values(cardCounts).some((copies) => copies > 4)) {
      showDeckError(
        'Incorrect card count - Same cards cannot exceed 4 copies in maindeck and sideboard combined, except basic lands'
      );
      hasError = true;
    }

    if (hasError) return false;

    getMaindeck(maindeckCards, values, firstPage, fontFamily);
    getSideboard(sideboardCards, values, firstPage, fontFamily);
    numberOfCards(
      totalMainboard,
      totalSideboard,
      firstPage,
      fontFamily,
      values
    );

    return true;
  };

  const generatePdf = async (toSend: PdfType): Promise<void> => {
    setShowButton(false);

    try {
      const url =
        process.env.NEXT_PUBLIC_DECKLIST_PDF_URL || '/pdf/decklist.pdf';
      const existingPdfBytes = await fetch(url).then((res) =>
        res.arrayBuffer()
      );
      const pdfDoc = await PDFDocument.load(existingPdfBytes);

      if (pdfDoc != null) {
        const pages = pdfDoc.getPages();
        const firstPage = pages[0];
        const fontFamily = await pdfDoc.embedFont(StandardFonts.TimesRoman);
        const {width, height} = firstPage.getSize();

        const pdfValues: PdfValuesType = {
          height,
          width,
          rightColumn: width / 2 + 46,
          leftColumn: 80
        };

        const descriptionItems: PdfItemType = {
          name: toSend.name,
          surname: toSend.surname,
          deckName: toSend.deckName,
          event: toSend.event
        };

        if (fontFamily != null) {
          const descValid = description(
            descriptionItems,
            firstPage,
            fontFamily,
            pdfValues
          );
          if (!descValid) return;

          const decklistValid = buildDecklist(
            toSend.mainboard,
            toSend.sideboard,
            firstPage,
            fontFamily,
            pdfValues
          );
          if (!decklistValid) return;
        }

        const pdfBytes = await pdfDoc.save();
        setShowButton(true);
        downloadjs(pdfBytes, 'decklist.pdf', 'application/pdf');
      }
    } catch (err) {
      console.log(err);
      setShowError(true);
      setErrorMessage(errors('forms.Incorrect form - fill form correctly'));
      setTimeout(() => {
        setShowButton(true);
      }, 2000);
      setTimeout(() => {
        setShowError(false);
      }, 2000);
    }
  };

  return {errorMessage, generatePdf, showButton, showError};
};

export default useDecklistPdf;
