import type {IconProps} from '@/components/Icons/types';

const ViewColumn = ({className = 'size-4 shrink-0'}: IconProps) => (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      width="20"
      height="20"
    >
        <path d="M3 3h18v18H3V3zm2 2v14h4V5H5zm6 0v14h2V5h-2zm4 0v14h4V5h-4z"/>
    </svg>
);

export default ViewColumn;