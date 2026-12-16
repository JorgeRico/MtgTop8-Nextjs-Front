import type {IconProps} from '@/components/Icons/types';

const Gavel = ({ className = '' }: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="none"
        preserveAspectRatio="none"
        style={{width: '20px', height: '20px'}}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path 
            d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61 1.42-1.42a10 10 0 1 0 1.41 1.41l-1.42 1.42A8 8 0 1 1 19.03 7.39z"
            fill="currentColor"
        />
    </svg>
);

export default Gavel;