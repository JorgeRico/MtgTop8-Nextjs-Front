import type {IconProps} from '@/components/Icons/types';

const DeleteSweep = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    height="22"
    width="22"
  >
      <path d="M19 2H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 16H8V4h11v14zM4 6H2v16h15v-2H4V6zm6-1h7v2h-7zm0 4h7v2h-7zm0 4h5v2h-5z"/>
  </svg>
); 

export default DeleteSweep;