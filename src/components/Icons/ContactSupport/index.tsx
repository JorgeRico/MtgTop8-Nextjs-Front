import type {IconProps} from '@/components/Icons/types';

const ContactSupport = ({ className = '' }: IconProps) => (
	<svg
		aria-hidden="true"
		className={className}
		fill="none"
		preserveAspectRatio="none"
		style={{width: '18px', height: '18px'}}
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path 
				d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.07L2 22l5.08-1.37C8.57 21.5 10.25 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.53 0-3.04-.4-4.36-1.15l-.36-.21-2.67.72.72-2.6-.23-.37A7.94 7.94 0 0 1 4 12c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8zm-.1-3.5h1.7v-1.7h-1.7v1.7zm.1-11.5c-1.93 0-3.5 1.57-3.5 3.5h1.7a1.8 1.8 0 1 1 3.6 0c0 1.8-2.7 1.6-2.7 4.5h1.7c0-2 2.7-2.3 2.7-4.5 0-1.93-1.57-3.5-3.5-3.5z"
				fill="currentColor"
		/>
	</svg>
);

export default ContactSupport;