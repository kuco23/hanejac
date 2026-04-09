import type { ReviewMeta } from '../../types/review';
import ReviewCard from './ReviewCard';

export default function ReviewGrid({ reviews }: { reviews: ReviewMeta[] }) {
  if (reviews.length === 0) {
    return (
      <div className="py-12 text-center text-text-secondary">
        No reviews found.
      </div>
    );
  }

  return (
    <div className="divide-y divide-border-subtle">
      {reviews.map((review) => (
        <ReviewCard key={review.slug} review={review} />
      ))}
    </div>
  );
}
