import SpinnerIcon from '@/components/Icons/Spinner';
import { SpinnerProps } from '@/interfaces/utils/spinner'

export default function Spinner({label}: SpinnerProps) {
	return (
		<div
			className="flex min-h-20 items-center gap-3 rounded-xl bg-surface-card p-4 text-sm leading-5 text-mana-black"
			role="status"
			aria-live="polite"
		>
			<SpinnerIcon className="block size-pip shrink-0" />
			<span>{label}</span>
		</div>
	);
}