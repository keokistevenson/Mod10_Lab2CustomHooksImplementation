
export interface UsePaginationReturn  {
    currentPage: number,
    totalPages: number,
    startItemIndex: number,
    endItemIndex: number,
    itemsOnCurrentPage: number,
    canNextPage: boolean,
    canPrevPage: boolean,
    setPage: (page: number) => void;
    nextPage: () => void;
    prevPage: () => void;
}
