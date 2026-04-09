import { useState, useEffect } from 'react';
import type { ReviewMeta } from '../types/review';

const INDEX_URL = `${import.meta.env.BASE_URL}reviews-index.json`;

export function useReviewIndex() {
  const [reviews, setReviews] = useState<ReviewMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(INDEX_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load reviews index: ${res.status}`);
        return res.json();
      })
      .then((data: ReviewMeta[]) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { reviews, loading, error };
}
