import type {IconProps} from '@/components/Icons/types';

const Badge = ({className = 'size-4 shrink-0'}: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="currentColor"
        viewBox="0 0 24 24"
        width="22"
        height="22"
    >
        <path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM12 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm6 13H6v-1c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1z"/>
    </svg>
);

export default Badge;