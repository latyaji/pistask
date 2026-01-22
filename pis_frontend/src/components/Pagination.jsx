import "./Filters.css"


export default function Pagination({ totalPages, currentPage, onPageChange }) {
  return (
    <div className="pagination-container">
      {[...Array(totalPages)].map((_, i) => (
        <button
         className="pagination-btn"
          key={i}
          onClick={() => onPageChange(i + 1)}
          style={{ fontWeight: currentPage === i + 1 ? "bold" : "normal" }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
