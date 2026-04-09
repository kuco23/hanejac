interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 py-8 text-sm">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 0}
        className="text-text-primary font-bold disabled:text-text-secondary disabled:font-normal disabled:cursor-not-allowed hover:opacity-60"
      >
        &larr; PREV
      </button>
      <span className="text-text-secondary">
        page {page + 1} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages - 1}
        className="text-text-primary font-bold disabled:text-text-secondary disabled:font-normal disabled:cursor-not-allowed hover:opacity-60"
      >
        NEXT &rarr;
      </button>
    </div>
  );
}
