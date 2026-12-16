import type {IconProps} from '@/components/Icons/types';

const MilitaryTech = ({ className = '' }: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="none"
        preserveAspectRatio="none"
        style={{width: '16px', height: '16px'}}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
>
  <path d="M17 3H7v2H4v2c0 2.55 1.92 4.63 4.4 4.94A5.99 5.99 0 0 0 11 14.66V17H7v2h10v-2h-4v-2.34a5.99 5.99 0 0 0 2.6-2.72C18.08 11.63 20 9.55 20 7V5h-3V3zM6 7h1v2.82C5.84 9.4 5 8.3 5 7H6zm12 0c0 1.3-.84 2.4-2 2.82V7h2zM12 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" fill="currentColor"/>
  <path d="m12 13 1.5 3 3.5.5-2.5 2.5.6 3.5-3.1-1.6-3.1 1.6.6-3.5L7 16.5l3.5-.5z" fill="currentColor"/>
</svg>
);

export default MilitaryTech;