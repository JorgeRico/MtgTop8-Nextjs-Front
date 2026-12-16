import type {IconProps} from '@/components/Icons/types';

const EmojiEvents = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    width="16"
    height="16"
  >
      <path d="M12.45 16h2.1L9.5 3H7.5L2.45 16h2.1l1.12-3h5.66l1.12 3zM6.42 11 8.5 5.45 10.58 11H6.42zM21 7l-6.5 6.5-2.5-2.5-1.41 1.41L14.5 16.8l7.91-7.91L21 7z" />
  </svg>
);

export default EmojiEvents;