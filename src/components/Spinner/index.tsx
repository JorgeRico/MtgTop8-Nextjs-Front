import SpinnerIcon from '@/components/Icons/Spinner';

interface SpinnerProps {
	label: string;
}

export default function Spinner({label}: SpinnerProps) {
	return (
		<div
			className="flex min-h-20 items-center gap-3 rounded-xl bg-surface-card p-4 text-sm leading-5 text-mana-black"
			role="status"
			aria-live="polite"
		>
			<SpinnerIcon className="block size-[18px] shrink-0" />
			<span>{label}</span>
		</div>
	);
}