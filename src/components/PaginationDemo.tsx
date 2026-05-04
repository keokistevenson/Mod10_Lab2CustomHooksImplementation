import { useState } from "react";
import usePagination from "../hooks/usePagination";


function PaginationDemo() {
    const [totalItems, setTotalItems] = useState(95);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const items: string[] = [];

    for (let i = 1; i <= totalItems; i++) {
        items.push("Item " + i);
    }

    const {
        currentPage,
        totalPages,
        startItemIndex,
        endItemIndex,
        itemsOnCurrentPage,
        canNextPage,
        canPrevPage,
        nextPage,
        prevPage,
        setPage,
    } = usePagination(items.length, itemsPerPage, 1);

    // Get only the items for the current page
    const currentItems = items.slice(startItemIndex, endItemIndex);

    // Create page numbers
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <div>
            <h2>Pagination Demo</h2>

            <label>
                Items per page:{" "}
                <select
                    value={itemsPerPage}
                    onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setPage(1); }}>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                </select>
            </label>

            <label>
                {"    "}Total Items:{" "}
                <input
                    type="number"
                    value={totalItems}
                    min={0}
                    onChange={(e) => {
                        setTotalItems(Number(e.target.value));
                        setPage(1); }}/>
            </label>
            <ol>
                {currentItems.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ol>
            <button onClick={prevPage} disabled={!canPrevPage}>Previous</button>

            <p>Page <input
                    type="number"
                    value={currentPage}
                    min={1}
                    max={totalPages}
                    onChange={(e) => setPage(Number(e.target.value))}
                /> of {totalPages}
            </p>

            <button onClick={nextPage} disabled={!canNextPage}>Next</button>

            <div>
                Showing items {startItemIndex + 1} - {endItemIndex}{" "}
                (Total on this page: {itemsOnCurrentPage})
            </div>

            <div>
                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => setPage(page)}>
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PaginationDemo;
