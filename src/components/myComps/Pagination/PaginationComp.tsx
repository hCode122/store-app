
interface PaginationProps {
  lastPage: number;
  currPage: number;
  setPage: (page: number) => void;
  className?: string;
}

const PaginationComp = ({ lastPage, currPage, setPage, className = '' }: PaginationProps) => {
  const pageOptions = Array.from({ length: lastPage }, (_, i) => i + 1);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= lastPage) {
      setPage(newPage);
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const page = parseInt(e.target.value, 10);
    setPage(page);
  };

  if (lastPage <= 1) return null;

  return (
    <div className={`flex items-center justify-center gap-4 px-3 py-2 rounded-md shadow-md bg-white ${className}`}>
      <button
        onClick={() => handlePageChange(currPage - 1)}
        disabled={currPage === 1}
        className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Prev
      </button>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">Page</span>
        <select
          value={currPage}
          onChange={handleSelectChange}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
        >
          {pageOptions.map((page) => (
            <option key={page} value={page}>
              {page}
            </option>
          ))}
        </select>
        <span className="text-sm text-gray-700">of {lastPage}</span>
      </div>

      <button
        onClick={() => handlePageChange(currPage + 1)}
        disabled={currPage === lastPage}
        className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default PaginationComp;