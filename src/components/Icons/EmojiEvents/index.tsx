import type {IconProps} from '@/components/Icons/types';

const EmojiEvents = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
      <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.4 4.94A5.99 5.99 0 0 0 11 15.66V19H7v2h10v-2h-4v-3.34a5.99 5.99 0 0 0 2.6-3.72C18.08 11.63 20 9.55 20 7V5h-1zm-12 5c-1.1 0-2-.9-2-2V7h2v3zm12-2c0 1.1-.9 2-2 2V7h2v1zM12 13a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
  </svg>

);

export default EmojiEvents;