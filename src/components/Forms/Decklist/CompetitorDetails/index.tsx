'use client';

import { useTranslations } from 'next-intl';
import FormInput from '@/components/Forms/Input';
import { FORMATS } from '@/fakeData/fakeDecklistData';
import { DecklistCompetitorDetailsProps } from '@/types/schemas/website/pdf';

const inputClass = 'w-full bg-surface-base text-mana-white rounded-lg px-3.5 py-2.5 font-body-md text-body-md placeholder:text-mana-black/50 focus:outline-none focus:ring-2 focus:ring-primary shadow-inner';
const labelClass = 'font-label-md text-label-md text-mana-white flex items-center justify-between';
const metaClass  = 'font-label-sm text-label-sm text-mana-black';

const CompetitorDetails = ({ format, onFieldChange, onFormatChange, onPlayerIdChange, playerId, values }: DecklistCompetitorDetailsProps) => {
	const t = useTranslations('decklist');

	return (
		<div className="bg-surface-card rounded-xl p-space-lg shadow-lg flex flex-col gap-space-md">
			<div className="flex items-center justify-between pb-space-xs">
				<div className="flex items-center gap-2">
					<span className="material-symbols-outlined text-primary text-size-22">
						badge
					</span>
					<h2 className="font-headline-sm text-headline-sm text-mana-white">
						{t('competitor_details')}
					</h2>
				</div>
				<span className={`${metaClass} uppercase tracking-wider`}>
					{t('mtr_section')}
				</span>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
				<FormInput
					containerClassName = "flex flex-col gap-1"
					id                 = "player-name"
					inputClassName     = {inputClass}
					label              = {
						<>
							<span>{t('first_name')}</span>
							<span className="text-primary text-size-10">{t('required')}</span>
						</>
					}
					labelClassName = {labelClass}
					name           = "name"
					onChange       = {onFieldChange}
					placeholder    = {t('first_name_placeholder')}
					type           = "text"
					value          = {values.name}
				/>
				<FormInput
					containerClassName = "flex flex-col gap-1"
					id                 = "player-surname"
					inputClassName     = {inputClass}
					label              = {
						<>
							<span>{t('surname')}</span>
							<span className="text-primary text-size-10">{t('required')}</span>
						</>
					}
					labelClassName = {labelClass}
					name           = "surname"
					onChange       = {onFieldChange}
					placeholder    = {t('surname_placeholder')}
					type           = "text"
					value          = {values.surname}
				/>
			</div>

			<FormInput
				containerClassName = "flex flex-col gap-1"
				id                 = "dci-id"
				inputClassName     = {`${inputClass} pl-10 font-stat-mono text-body-md focus:ring-mana-blue`}
				label              = {
					<>
						<span>{t('circuit_player_id')}</span>
						<span className={metaClass}>{t('optional_recommended')}</span>
					</>
				}
				labelClassName   = {labelClass}
				leadingIcon      = {
					<span className="material-symbols-outlined absolute left-3 text-mana-black text-size-18">
						pin
					</span>
				}
				name             = "dci-id"
				onChange         = {(e) => onPlayerIdChange(e.target.value)}
				placeholder      = {t('circuit_player_id_placeholder')}
				type             = "text"
				value            = {playerId}
				wrapperClassName = "relative flex items-center"
			/>

			<FormInput
				containerClassName = "flex flex-col gap-1"
				id                 = "event-name"
				inputClassName     ={inputClass}
				label              = {
					<>
						<span>{t('event_name')}</span>
						<span className="text-mana-blue text-size-10 font-semibold">
							{t('active_series')}
						</span>
					</>
				}
				labelClassName = {labelClass}
				name=           "event"
				onChange       = {onFieldChange}
				placeholder    = {t('event_name_placeholder')}
				type           = "text"
				value          = {values.event}
			/>

			<div className="flex flex-col gap-1.5">
				<label className={labelClass}>{t('tournament_format')}</label>
				<div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 p-1 bg-surface-base rounded-lg">
					{FORMATS.map((option) => (
						<button
							aria-pressed={format === option}
							className={`form-padding rounded text-center font-label-sm text-label-sm transition-all ${format === option ? 'bg-primary-container text-white shadow-sm' : 'text-mana-black hover:text-mana-white hover:bg-surface-elevated'}`}
							key={option}
							onClick={() => onFormatChange(option)}
							type="button"
						>
							{option}
						</button>
					))}
				</div>
			</div>

			<FormInput
				containerClassName = "flex flex-col gap-1"
				id                 = "deck-name"
				inputClassName     = {inputClass}
				label              = {
					<>
						<span>{t('deck_name')}</span>
						<span className="flex items-center gap-1">
							<span className="w-2 h-2 rounded-full bg-mana-blue"></span>
							<span className="w-2 h-2 rounded-full bg-mana-red"></span>
							<span className={`${metaClass} text-size-10`}>
								{t('archetype_hint')}
							</span>
						</span>
					</>
				}
				labelClassName = {labelClass}
				name           = "deckName"
				onChange       = {onFieldChange}
				placeholder    = {t('deck_name_placeholder')}
				type           = "text"
				value          = {values.deckName}
			/>
		</div>
	);
};

export default CompetitorDetails;
