export type PdfItemType = {
  name: string;
  surname: string;
  deckName: string;
  event: string;
};

export type PdfValuesType = {
  height: number;
  width: number;
  rightColumn: number;
  leftColumn: number;
};

export type PdfCardType = {
  num: string;
  card: string;
};

import {Format} from '@/fakeData/fakeDecklistData';

export type PdfType = {
  name: string;
  surname: string;
  deckName: string;
  event: string;
  mainboard: string;
  sideboard: string;
};

export interface DecklistCompetitorDetailsProps {
  format: Format;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFormatChange: (format: Format) => void;
  onPlayerIdChange: (value: string) => void;
  playerId: string;
  values: PdfType;
}

export interface DecklistPlatformIntegrationProps {
  onLoadSample: () => void;
  onReset: () => void;
}

export interface DeckEditorProps {
  isMainboardValid: boolean;
  isSideboardValid: boolean;
  mainboard: string;
  mainboardCount: number;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  sideboard: string;
  sideboardCount: number;
}

export interface DecklistExportPanelProps {
  deckName: string;
  errorMessage: string;
  event: string;
  format: Format;
  fullName: string;
  isMainboardValid: boolean;
  isSideboardValid: boolean;
  mainboardCount: number;
  onCopyPlaintext: () => void;
  playerId: string;
  showButton: boolean;
  showError: boolean;
  sideboardCount: number;
}
