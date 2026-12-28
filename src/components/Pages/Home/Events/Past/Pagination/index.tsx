import { useState, useEffect } from 'react';
import { PaginationType } from '@/interfaces/utils/pagination';
import { useTranslations } from 'next-intl';
import { pastStyles } from '@/components/Pages/Home/Events/Past/styles';

const Pagination = ({ total, itemsPerPage, currentPage, setCurrentPage, isDisabled = false }: PaginationType) => {
  const [ firstPage ]               = useState<number>(1);
  const [ lastPage ]                = useState<number>(Math.ceil(total / itemsPerPage));
  const [ pageArray, setPageArray ] = useState<number[]>([]);
  const t                           = useTranslations('language');

  const handleClick = (number: number) => {
    setCurrentPage(number);
  };

  const handleClickNext = () => {
    setCurrentPage(currentPage + 1);
  };

  const handleClickPrevious = () => {
    setCurrentPage(currentPage - 1);
  };

  const getPageNumbersArray = () => {
    setPageArray([...Array(Math.ceil(lastPage)).keys()].map((x) => ++x));
  };

  useEffect(() => {
    getPageNumbersArray();
  }, []);

  // TODO: prev and next button are disabled now

  return (
    <>
      {!isDisabled && (
        <section className="flex flex-wrap items-center justify-center gap-1 sm:justify-start">
          <button
            aria-label={t('Previous page')}
            disabled={firstPage == currentPage}
            className={
              firstPage == currentPage
                ? 'hidden'
                : `hidden ${pastStyles.seasonButton}`
            }
            onClick={() => handleClickPrevious()}
          >
            <span>&#171;</span>
          </button>
          {pageArray?.map((number) => (
            <button
              key={number}
              aria-label={t('Current page')}
              disabled={isDisabled || number == currentPage}
              className={
                number != currentPage
                  ? pastStyles.seasonButton
                  : `${pastStyles.seasonButton} ${pastStyles.seasonButtonActive}`
              }
              onClick={() => handleClick(number)}
            >
              {number}
            </button>
          ))}
          <button
            aria-label={t('Next page')}
            className={
              lastPage == currentPage
                ? 'hidden'
                : `hidden ${pastStyles.seasonButton}`
            }
            onClick={() => handleClickNext()}
          >
            <span>&#187;</span>
          </button>
        </section>
      )}
    </>
  );
};

export default Pagination;
