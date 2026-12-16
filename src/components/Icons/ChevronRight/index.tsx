import type {IconProps} from '@/components/Icons/types';

const ChevronRight = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    width="16"
    height="16"
  >
      <path d="M9.29 6.71 13.88 12l-4.59 5.29L10.71 19l6-7-6-7z"/>
  </svg>
);

export default ChevronRight;