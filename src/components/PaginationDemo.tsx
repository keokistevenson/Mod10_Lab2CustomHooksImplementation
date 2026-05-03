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
        canNextPage,
        canPrevPage,
        nextPage,
        prevPage,
    } = usePagination(items.length, 10, 1);

    // Get only the items for the current page
    const currentItems = items.slice(startItemIndex, endItemIndex);

    return (
        <div>
            <h2>Pagination Demo</h2>

            <p>git 
                Page {currentPage} of {totalPages}
            </p>

            <ol>
                {currentItems.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ol>

            <button onClick={prevPage} disabled={!canPrevPage}>Previous</button>

            <button onClick={nextPage} disabled={!canNextPage}>Next</button>


        </div>
    );
}

export default PaginationDemo;