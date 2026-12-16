import type {IconProps} from '@/components/Icons/types';

const Hub = ({className = 'size-4 shrink-0'}: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    width="20"
    height="20"
  >
      <path d="M17 16.18V14h-2v2.18c-.85.3-1.52.97-1.82 1.82H10.82A3 3 0 0 0 9 16.18V13.9a5 5 0 0 0 4-4.9c0-.34-.04-.68-.1-1H15v-2h-2.18A3 3 0 1 0 7 6.18V8H5v2h2v-.1a5 5 0 0 0 0 3.2V16H5v2h2v-1.82A3 3 0 1 0 10.82 20h2.36A3 3 0 1 0 17 16.18zM9 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm6-9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm3 10a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
  </svg>
);

export default Hub;