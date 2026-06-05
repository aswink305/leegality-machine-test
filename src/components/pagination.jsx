import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";

/**
 * Reusable pagination component.
 *
 * Controlled — the parent owns the current page and passes it back in.
 *
 * @param {number} currentPage   1-based current page.
 * @param {number} totalPages    Total number of pages. (Pass this OR totalItems+pageSize.)
 * @param {number} totalItems    Total item count, used to derive totalPages.
 * @param {number} pageSize      Items per page (default 10), used with totalItems.
 * @param {number} siblingCount  Page numbers to show on each side of current (default 1).
 * @param {(page:number)=>void} onPageChange  Called with the new page.
 */
export default function Pagination({
  currentPage = 1,
  totalPages,
  totalItems,
  pageSize = 10,
  siblingCount = 1,
  onPageChange,
}) {
  // Coerce in case the page comes from a URL param (a string), otherwise
  // `currentPage + siblingCount` concatenates instead of adding.
  const page = Number(currentPage) || 1;
  const pageCount =
    totalPages ?? Math.max(1, Math.ceil((totalItems || 0) / pageSize));

  if (pageCount <= 1) return null;

  const goToPage = (target) => {
    const next = Math.min(Math.max(1, target), pageCount);
    if (next !== page) onPageChange?.(next);
  };

  const pages = getPageRange(page, pageCount, siblingCount);

  const baseBtn =
    "flex items-center justify-center border border-gray-300 text-sm font-medium leading-5 h-9 focus:outline-none transition-colors";
  const enabled = "bg-white text-[#31323b] hover:bg-gray-100";
  const disabled = "bg-white text-gray-400 cursor-not-allowed";

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-4">
      <ul className="flex gap-1 -space-x-px">
        <li>
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className={`${baseBtn} gap-1 rounded-s-md px-3 ${
              page === 1 ? disabled : enabled
            }`}
          >
            <GrFormPreviousLink size={16} />
            Previous
          </button>
        </li>

        {pages.map((p, i) =>
          p === DOTS ? (
            <li key={`dots-${i}`}>
              <span className={`${baseBtn} ${disabled} w-9`}>…</span>
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => goToPage(p)}
                aria-current={p === page ? "page" : undefined}
                className={`${baseBtn} w-9 ${
                  p === page
                    ? "text-white bg-[#378cef] border-[#378cef] relative "
                    : enabled
                }`}
              >
                {p}
              </button>
            </li>
          ),
        )}

        <li>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === pageCount}
            className={`${baseBtn} gap-1 rounded-e-md px-3 ${
              page === pageCount ? disabled : enabled
            }`}
          >
            Next
            <GrFormNextLink size={16} />
          </button>
        </li>
      </ul>
    </nav>
  );
}

const DOTS = "...";

/**
 * Build the array of page numbers to render, inserting DOTS where pages are skipped.
 * e.g. [1, '...', 4, 5, 6, '...', 20]
 */
function getPageRange(currentPage, pageCount, siblingCount) {
  // Show all pages if they fit: first + last + current + siblings on each side + 2 dots.
  const totalToShow = siblingCount * 2 + 5;
  if (totalToShow >= pageCount) {
    return range(1, pageCount);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, pageCount);

  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < pageCount - 1;

  if (!showLeftDots && showRightDots) {
    const leftCount = siblingCount * 2 + 3;
    return [...range(1, leftCount), DOTS, pageCount];
  }

  if (showLeftDots && !showRightDots) {
    const rightCount = siblingCount * 2 + 3;
    return [1, DOTS, ...range(pageCount - rightCount + 1, pageCount)];
  }

  return [1, DOTS, ...range(leftSibling, rightSibling), DOTS, pageCount];
}

function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
