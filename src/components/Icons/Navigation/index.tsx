import type {IconProps} from '@/components/Icons/types';

const Navigation = ({ className = '' }: IconProps) => (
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
                d="M12 2 3 21l9-4 9 4-9-19zm0 4.5 4.8 10.1L12 14.5l-4.8 2.1L12 6.5z"
                fill="currentColor"
        />
    </svg>
);

export default Navigation;