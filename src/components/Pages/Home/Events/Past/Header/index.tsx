import Pagination from '@/components/Pages/Home/Events/Past/Pagination';
import { useTranslations } from 'next-intl';
import { useAssetPath } from '@/hooks/useCommon';
import { PastLeaguesHeaderProps } from '@/interfaces/league';
import { pastStyles } from '@/components/Pages/Home/Events/Past/styles';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';

const PastLeaguesHeader = ({ title, totalPastLeagues, numItems, currentPage, setCurrentPage, isLoading = false }: PastLeaguesHeaderProps) => {
    const t             = useTranslations('past-leagues');
    const { assetPath } = useAssetPath('home');

    return (
        <>
            <header className="section-header flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="section-heading flex items-center gap-2">
                    <span
                        className={`heading-icon ${pastStyles.headingIcon}`}
                        aria-hidden="true"
                    >
                        <img className="block" src={`${assetPath}/past.png`} alt="" />
                    </span>
                    <div>
                        <h2
                        id="past-leagues-title"
                        className={`mb-2 ${pastStyles.headingTitle}`}
                        >
                        {title}
                        </h2>
                        <p className={pastStyles.headingText}>{t('text-description')}</p>
                    </div>
                </div>
                <nav className="mt-2 season-picker flex w-full flex-wrap items-center justify-center gap-1 sm:w-auto sm:flex-nowrap sm:justify-start" aria-label="Filter leagues by season">
                    <span className={pastStyles.seasonLabel}>{t('season')}:</span>
                    
                    {totalPastLeagues > 0 ? (
                        <Pagination
                            total={totalPastLeagues}
                            itemsPerPage={numItems}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                            isDisabled={isLoading}
                        ></Pagination>
                    ) : (
                        <div className="spinner flex items-center gap-2">
                            <ButtonSpinner className="size-4" />
                        </div>
                    )}
                </nav>
            </header>
        </>
    );
};

export default PastLeaguesHeader;
