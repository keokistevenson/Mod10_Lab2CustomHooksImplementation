import usePagination from "../hooks/usePagination";

function PaginationDemo() {
    const items: string[] = [];

    for (let i = 1; i <= 95; i++) {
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
    } = usePagination(items.length, 10, 1);

    // Get only the items for the current page
    const currentItems = items.slice(startItemIndex, endItemIndex);

    return (
        <div>
            <h2>Pagination Demo</h2>

            <label>Items per page: </label><select></select>  <label>Total Items:</label> <input></input>

            <ol>
                {currentItems.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ol>

            <button onClick={prevPage} disabled={!canPrevPage}>Previous</button>

            <p>
                Page <input
                    type="number"
                    value={currentPage}
                    min={1}
                    max={totalPages}
                    onChange={(e) => setPage(Number(e.target.value))}
                /> of {totalPages}
            </p>

            <button onClick={nextPage} disabled={!canNextPage}>Next</button>

            <div>Showing items {startItemIndex + 1} - {endItemIndex} {" "} (Total on this page: {itemsOnCurrentPage})</div>
        </div>
    );
}

export default PaginationDemo;