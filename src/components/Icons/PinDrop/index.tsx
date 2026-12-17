import type {IconProps} from '@/components/Icons/types';

const PinDrop = ({ className = '' }: IconProps) => (
	<svg
		aria-hidden="true"
		className={className}
		fill="none"
		preserveAspectRatio="none"
		style={{display: 'block'}}
		viewBox="0 0 24 24"
        width="23"
        height="23"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path 
				d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"
				fill="currentColor"
		/>
	</svg>
);

export default PinDrop;