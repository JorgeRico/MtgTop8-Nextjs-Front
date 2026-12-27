import type {IconProps} from '@/components/Icons/types';

const DeleteSweep = ({className = 'size-4 shrink-0'}: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="currentColor"
        viewBox="0 0 24 24"
        width="16"
        height="16"
    >
        <path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6a3 3 0 0 1 6 0v2H9V6zm9 14H6V10h12v10zm-6-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
    </svg>
);

export default DeleteSweep;