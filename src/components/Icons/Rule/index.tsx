import type {IconProps} from '@/components/Icons/types';

const Rule = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    height="16"
    width="16"
  >
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 13l1.41-1.41L11 14.17l4.59-4.58L17 11l-6 6-3-4z" />
  </svg>
);

export default Rule;