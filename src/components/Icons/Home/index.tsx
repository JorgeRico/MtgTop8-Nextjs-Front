import type {IconProps} from '@/components/Icons/types';

const Home = ({ className = '' }: IconProps) => (
    <svg
        aria-hidden="true"
        className={className}
        fill="none"
        preserveAspectRatio="none"
        style={{width: '22px', height: '22px'}}
        viewBox="0 -960 960 960"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path 
                d="M220-180h150v-250h220v250h150v-390L480-765 220-570v390Zm-60 60v-480l320-240 320 240v480H530v-250H430v250H160Zm320-353Z"
                fill="currentColor"
        />
    </svg>
);

export default Home;