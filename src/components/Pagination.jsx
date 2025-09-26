export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center mt-6 gap-2">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded-lg border text-sm ${
            page === currentPage
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-slate-700 hover:bg-blue-50 border-slate-300"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
