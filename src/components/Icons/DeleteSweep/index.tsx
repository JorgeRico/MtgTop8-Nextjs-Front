import type {IconProps} from '@/components/Icons/types';

const DeleteSweep = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
      <path d="M15 4V3H9v1H4v2h16V4h-5zM6 8v11c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V8H6zm3 2h2v8H9v-8zm4 0h2v8h-2v-8zM21 8v2h-2V8h2zm-2 4h2v2h-2v-2zm2 4v2h-2v-2h2z"/>
  </svg>
);

export default DeleteSweep;