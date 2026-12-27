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
      <path d="m23 12-2.44-2.79.34-3.69-3.63-.82L15.5 1.5 12 3 8.5 1.5 6.73 4.7l-3.63.81.34 3.7L1 12l2.44 2.79-.34 3.69 3.63.82L8.5 22.5 12 21l3.5 1.5 1.77-3.2 3.63-.81-.34-3.7L23 12zm-12 5-4-4 1.41-1.41L11 14.17l5.59-5.58L18 10l-7 7z" />
  </svg>
);

export default EmojiEvents;