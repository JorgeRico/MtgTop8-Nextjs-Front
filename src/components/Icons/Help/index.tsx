import type {IconProps} from '@/components/Icons/types';

const Help = ({ className = '' }: IconProps) => (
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
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75-.9.92C13.45 13.9 13 14.5 13 16h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26A2 2 0 1 0 10 10H8a4 4 0 1 1 7.07 2.25z"
                fill="currentColor"
        />
    </svg>
);

export default Help;