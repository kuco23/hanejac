import { useMemo, useCallback } from 'react';
import Fuse from 'fuse.js';
import type { ReviewMeta } from '../types/review';

export function useSearch(reviews: ReviewMeta[]) {
  const fuse = useMemo(
    () =>
      new Fuse(reviews, {
        keys: [
          { name: 'title', weight: 0.4 },
          { name: 'director', weight: 0.2 },
          { name: 'tags', weight: 0.2 },
          { name: 'excerpt', weight: 0.2 },
        ],
        threshold: 0.3,
        includeScore: true,
      }),
    [reviews],
  );

  const search = useCallback(
    (query: string): ReviewMeta[] => {
      if (!query.trim()) return reviews;
      return fuse.search(query).map((result) => result.item);
    },
    [fuse, reviews],
  );

  return { search };
}
