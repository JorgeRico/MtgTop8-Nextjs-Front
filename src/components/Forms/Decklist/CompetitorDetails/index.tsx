'use client';

import { useTranslations } from 'next-intl';
import FormInput from '@/components/Forms/Input';
import { FORMATS } from '@/fakeData/fakeDecklistData';
import { DecklistCompetitorDetailsProps } from '@/interfaces/utils/pdf';
import Pin from '@/components/Icons/Pin';
import Badge from '@/components/Icons/Badge';

const inputClass = 'contact-form-control w-full rounded-md border border-border-subtle bg-surface-base p-4 text-on-surface font-inter-regular text-size-14 font-normal leading-5 transition-colors duration-160 ease-contact outline-none placeholder:text-mana-black placeholder:opacity-100 hover:border-surface-container-highest focus:border-mana-blue focus:bg-surface-elevated';
const labelClass = 'mb-1 font-label-md text-label-md text-mana-white flex items-center justify-between';
const metaClass  = 'font-label-sm text-label-sm text-mana-black';

const CompetitorDetails = ({ format, onFieldChange, onFormatChange, onPlayerIdChange, playerId, values }: DecklistCompetitorDetailsProps) => {
	const t = useTranslations('decklist');

	return (
		<div className="bg-surface-card rounded-xl shadow-lg flex flex-col gap-space-md mb-5 p-8">
			<div className="flex items-center justify-between pb-space-xs mb-3">
				<div className="flex items-center gap-2">
					<Badge className="text-primary"></Badge>
					<h2 className="font-headline-sm text-headline-sm text-mana-white">
						{t('competitor_details')}
					</h2>
				</div>
				<span className={`${metaClass} uppercase tracking-wider`}>
					{t('mtr_section')}
				</span>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xl mb-2">
				<FormInput
					containerClassName = "flex flex-col gap-1 mb-1"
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
					containerClassName = "flex flex-col gap-1 mb-1"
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
				containerClassName = "flex flex-col gap-1 mb-2"
				id                 = "dci-id"
				inputClassName     = {`${inputClass} pl-10 font-stat-mono text-body-md focus:ring-mana-blue`}
				label              = {
					<>
						<span>{t('circuit_player_id')}</span>
						<span className={metaClass}>{t('optional_recommended')}</span>
					</>
				}
				labelClassName   = {labelClass}
				leadingIcon      = {<Pin className="absolute left-3 text-mana-black text-size-18"></Pin>}
				name             = "dci-id"
				onChange         = {(e) => onPlayerIdChange(e.target.value)}
				placeholder      = {t('circuit_player_id_placeholder')}
				type             = "text"
				value            = {playerId}
				wrapperClassName = "relative flex items-center"
			/>

			<FormInput
				containerClassName = "flex flex-col gap-1 mb-2"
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

			<div className="flex flex-col gap-1.5 mb-3">
				<label className={labelClass}>{t('tournament_format')}</label>
				<div className="grid grid-cols-3 sm:grid-cols-5 gap-2 contact-form-control w-full rounded-md border border-border-subtle bg-surface-base p-3 text-on-surface font-inter-regular text-size-14 font-normal leading-5 transition-colors duration-160 ease-contact outline-none placeholder:text-mana-black placeholder:opacity-100 hover:border-surface-container-highest focus:border-mana-blue focus:bg-surface-elevated">
                    
					{FORMATS.map((option) => (
						<button
							aria-pressed={format === option}
							className={`p-2.5 rounded text-center font-label-sm text-label-sm transition-all ${format === option ? 'bg-primary-container text-white shadow-sm' : 'text-mana-black hover:text-mana-white hover:bg-surface-elevated'}`}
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
