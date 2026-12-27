import type {IconProps} from '@/components/Icons/types';

const DeleteSweep = ({className = 'size-4 shrink-0'}: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="currentColor"
        viewBox="0 0 24 24"
        height="18"
        width="18"
    >
        <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 19.9c-4.1-1.3-7-5.67-7-9.9V6.3l7-3.11 7 3.11V11c0 4.23-2.9 8.6-7 9.9z"/>
        <path d="m10.59 13.17-2.3-2.3-1.41 1.42L10.59 16l6.12-6.12-1.42-1.41z"/>
    </svg>
);

export default DeleteSweep;