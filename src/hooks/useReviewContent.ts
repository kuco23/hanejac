import { useState, useEffect } from 'react';
import fm from 'front-matter';
import type { ReviewMeta } from '../types/review';

const REVIEWS_BASE = `${import.meta.env.BASE_URL}reviews/`;

interface ReviewContent {
  meta: ReviewMeta;
  body: string;
}

export function useReviewContent(slug: string | undefined) {
  const [review, setReview] = useState<ReviewContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setError('No slug provided');
      setLoading(false);
      return;
    }

    fetch(`${REVIEWS_BASE}${slug}.md`)
      .then((res) => {
        if (!res.ok) throw new Error(`Review not found: ${res.status}`);
        return res.text();
      })
      .then((raw) => {
        const { attributes, body } = fm<ReviewMeta>(raw);
        setReview({ meta: attributes, body });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  return { review, loading, error };
}
