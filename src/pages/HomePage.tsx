import { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useReviewIndex } from '../hooks/useReviewIndex';
import { useSearch } from '../hooks/useSearch';
import SearchBar from '../components/search/SearchBar';
import ReviewGrid from '../components/review/ReviewGrid';
import Pagination from '../components/ui/Pagination';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const PER_PAGE = 20;

export default function HomePage() {
  const { reviews, loading, error } = useReviewIndex();
  const { search } = useSearch(reviews);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const tag = searchParams.get('tag') ?? '';
  const page = parseInt(searchParams.get('page') ?? '0', 10);

  const filteredReviews = useMemo(() => {
    let result = query ? search(query) : reviews;
    if (tag) {
      result = result.filter((r) => r.tags.includes(tag));
    }
    return result;
  }, [reviews, query, tag, search]);

  const totalPages = Math.ceil(filteredReviews.length / PER_PAGE);
  const pagedReviews = filteredReviews.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(updates)) {
          if (value === null || value === '') {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        }
        return next;
      });
    },
    [setSearchParams],
  );

  const handleSearch = useCallback(
    (q: string) => {
      updateParams({ q: q || null, page: null });
    },
    [updateParams],
  );

  const handlePageChange = useCallback(
    (p: number) => {
      updateParams({ page: p === 0 ? null : String(p) });
    },
    [updateParams],
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-center py-12 text-red-400">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <SearchBar value={query} onChange={handleSearch} />
      {tag && (
        <div className="mt-4 text-sm text-text-secondary">
          Filtering by tag:{' '}
          <span className="text-text-primary font-bold">{tag}</span>
          <button
            onClick={() => updateParams({ tag: null, page: null })}
            className="ml-2 text-text-secondary hover:text-text-primary"
          >
            &times; clear
          </button>
        </div>
      )}
      <div className="mt-2 text-xs text-text-secondary">
        {filteredReviews.length} review{filteredReviews.length !== 1 ? 's' : ''}
      </div>
      <ReviewGrid reviews={pagedReviews} />
      <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
}
