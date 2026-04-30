export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="p-4 border-t flex justify-center gap-2">
      {[...Array(totalPages)].map((_, i) => {
        const pageNumber = i + 1;
        return (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`btn ${currentPage === pageNumber ? "btn-primary text-white" : ""}`}
          >
            {pageNumber}
          </button>
        );
      })}
    </div>
  );
}
