import { CardModalState } from '@/interfaces/stats';

export interface ModalType {
    img       : string;
    name      : string;
    modalType : string;
}

export interface StatsPanelProps {
    cardModal    : CardModalState | null;
    setCardModal : (cardModal: CardModalState | null) => void;
}