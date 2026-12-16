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
            d="m1 21 6-6 2 2-6 6-2-2zm19.5-13.5-3-3-2 2-3-3-2 2 3 3-2 2 3 3 2-2 3 3 2-2-3-3 2-2zM9 10l5 5 2-2-5-5-2 2z"
            fill="currentColor"
        />
    </svg>
);

export default Gavel;