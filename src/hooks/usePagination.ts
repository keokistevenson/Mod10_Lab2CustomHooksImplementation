import { useState } from "react";
import type { UsePaginationReturn } from "../types";

function usePagination(
    totalItems: number,
    itemsPerPage: number = 10,
    initialPage: number = 1
): UsePaginationReturn {

    // Helper function - Not Action
    function getValidPage(pageNumber: number): number {
        if (pageNumber < 1) return 1;
        if (pageNumber > totalPages) return totalPages;
        return pageNumber;
    }

    // Starts with initial page upon load
    const [currentPage, setCurrentPage] = useState(initialPage);

    // Derived or calculated values
    // Math.ceil rounds up extras to next integer (if there is a remainder)
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const startItemIndex = (currentPage - 1) * itemsPerPage;
    const endItemIndex = (currentPage === totalPages) ? totalItems : startItemIndex + itemsPerPage;
    const itemsOnCurrentPage = endItemIndex - startItemIndex;
    const canNextPage = currentPage < totalPages;
    const canPrevPage = currentPage > 1;

    // Actions
    function setPage(potentialPage: number): void {
        setCurrentPage(getValidPage(potentialPage));
    }

    function nextPage(): void {
        setCurrentPage(prevPage => {
            if (prevPage >= totalPages) return totalPages;
            return prevPage + 1;
        });
    }

    function prevPage(): void {
        setCurrentPage(prevPage => {
            if (prevPage <= 1) return 1;
            return prevPage - 1;
        });
    }

    // Return what the component needs
    return {
        currentPage,
        totalPages,
        startItemIndex,
        endItemIndex,
        itemsOnCurrentPage,
        canNextPage,
        canPrevPage,
        setPage,
        nextPage,
        prevPage,
    };
}

export default usePagination;