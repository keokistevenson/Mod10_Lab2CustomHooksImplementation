import { useState } from "react";

function usePagination(
    totalItems: number,
    itemsPerPage: number = 10,
    initialPage: number = 1
) {

    // Starts with initial page upon load
    const [currentPage, setCurrentPage] = useState(initialPage);

    // Math.ceil rounds up extras to next integer (if there is a remainder)
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const startItemIndex = (currentPage - 1) * itemsPerPage;
    const endItemIndex = (currentPage === totalPages) ? totalItems : startItemIndex + itemsPerPage;
    const itemsOnCurrentPage = endItemIndex - startItemIndex;
    const canNextPage = currentPage < totalPages;
    const canPrevPage = currentPage > 1;



}

export default usePagination;