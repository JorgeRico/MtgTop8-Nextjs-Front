import type {IconProps} from '@/components/Icons/types';

const DeleteSweep = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    height="16"
    width="16"
  >
        <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 13h2v-2h1c1.1 0 2-.9 2-2s-.9-2-2-2H9v6zm2-4V9h1v1h-1zm5 4h2c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2h-2v6zm2-4v2h-1V9h1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z"/>
  </svg>
);

export default DeleteSweep;