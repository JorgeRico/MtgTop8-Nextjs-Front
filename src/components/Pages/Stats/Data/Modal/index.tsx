'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import CloseIcon from '@/components/Icons/Close';
import { StatsPanelProps } from '@/interfaces/utils/modal';

const StatsPanelModal = ({cardModal, setCardModal}: StatsPanelProps) => {
	const t                               = useTranslations('stats');
	const asideRef                        = useRef<HTMLElement>(null);
	const closeButtonRef                  = useRef<HTMLButtonElement>(null);
	const wasOpenRef                      = useRef<boolean>(false);
	const [ imageLoaded, setImageLoaded ] = useState<boolean>(false);
	const [ imageError, setImageError ]   = useState<boolean>(false);
	const isOpen                          = Boolean(cardModal);

	useEffect(() => {
		if (!isOpen) {
			wasOpenRef.current = false;
			return;
		}

		if (!wasOpenRef.current) {
			wasOpenRef.current = true;
			closeButtonRef.current?.focus();
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setCardModal(null);
		};

		const handlePointerDown = (event: MouseEvent) => {
			const target = event.target as Element | null;

			if (asideRef.current?.contains(target)) return;
			if (target?.closest('[data-card-preview-trigger]')) return;

			setCardModal(null);
		};

		window.addEventListener('keydown', handleKeyDown);
		document.addEventListener('mousedown', handlePointerDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			document.removeEventListener('mousedown', handlePointerDown);
		};
	}, [isOpen, setCardModal]);

	useEffect(() => {
		setImageLoaded(false);
		setImageError(false);
	}, [cardModal?.src]);

	if (!cardModal) return null;

	return (
		<>
			<div className="fixed inset-0 z-40 bg-ink-900/25" aria-hidden="true" />
			<aside
				aria-labelledby="card-modal-title"
				ref={asideRef}
				aria-modal="false"
				className="slide-in-right fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-outline-variant/20 bg-surface-container-low shadow-2xl"
				role="dialog"
			>
				<div className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-space-md py-3">
					<span className="font-label-sm text-label-sm text-white uppercase tracking-wider">
						{t('card_preview')}
					</span>
					<button
						aria-label="Close"
						className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container-high text-white transition-colors hover:text-on-surface"
						onClick={() => setCardModal(null)}
						ref={closeButtonRef}
						type="button"
					>
						<CloseIcon className="size-5 shrink-0" />
					</button>
				</div>

				<div className="flex flex-1 flex-col gap-space-md overflow-y-auto p-space-md">
					<div className="relative flex items-start justify-center rounded-2xl bg-surface-base/60 p-4">
						{!imageLoaded && !imageError && (
							<div className="blink blured aspect-card w-full max-w-card-image rounded-2xl bg-surface-container" />
						)}
						{imageError ? (
							<div className="flex aspect-card w-full max-w-card-image items-center justify-center rounded-2xl bg-surface-container text-body-sm text-mana-black">
								{t('image_unavailable')}
							</div>
						) : (
							<img
								alt={cardModal.name}
								className={`w-full max-w-card-image rounded-2xl shadow-2xl transition-opacity ${imageLoaded ? 'opacity-100' : 'absolute opacity-0'}`}
								onError={() => setImageError(true)}
								onLoad={() => setImageLoaded(true)}
								src={cardModal.src}
							/>
						)}
					</div>

					<div className="flex flex-col gap-2">
						{cardModal.label && (
							<div className="flex items-center gap-2">
								<span className={`h-2 w-2 rounded-full ${cardModal.accent ?? 'bg-primary'}`} />
								<span className="font-label-sm text-label-sm text-mana-black uppercase">{cardModal.label}</span>
							</div>
						)}
						<h3 className="font-headline-md text-headline-md text-mana-white" id="card-modal-title">
							{cardModal.name}
						</h3>
						{cardModal.num !== undefined && (
							<div className="flex items-baseline gap-2">
								<span className="font-stat-mono text-headline-lg text-arcane-gold">{cardModal.num}</span>
								<span className="text-body-sm text-mana-black">{t('card_appearances')}</span>
							</div>
						)}
                        <span className="mt-2 flex items-center gap-2 ">
                            <span>•</span>
                            <a
                                className="text-body-sm text-mana-white underline-offset-2 hover:text-primary hover:underline"
                                href={`https://scryfall.com/search?q=${encodeURIComponent(`!"${cardModal.name}"`)}`}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <span>{t('view_on_scryfall')}</span>
                            </a>
                        </span>
                        
					</div>
				</div>
			</aside>
		</>
	);
};

export default StatsPanelModal;
