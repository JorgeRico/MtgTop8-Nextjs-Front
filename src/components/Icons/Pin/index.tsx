import type {IconProps} from '@/components/Icons/types';

const Pin = ({className = 'size-4 shrink-0'}: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="currentColor"
        viewBox="0 0 24 24"
        width="18"
        height="18"
    >
        <path d="M16 9V4l1-1V2H7v1l1 1v5l-2 2v2h5v9h2v-9h5v-2l-2-2z"/>
    </svg>
);

export default Pin;