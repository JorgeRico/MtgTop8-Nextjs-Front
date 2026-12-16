import type {IconProps} from '@/components/Icons/types';

const Download = ({ className = '' }: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="none"
        preserveAspectRatio="none"
        style={{width: '16px', height: '16px'}}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path 
                d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"
                fill="currentColor"
        />
    </svg>
);

export default Download;