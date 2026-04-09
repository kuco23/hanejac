import { Link } from 'react-router-dom';
import type { ReviewMeta } from '../../types/review';
import ReviewTagPill from './ReviewTagPill';

export default function ReviewCard({ review }: { review: ReviewMeta }) {
  return (
    <article className="py-6">
      <div className="flex items-center gap-3 text-xs text-text-secondary mb-2">
        <time dateTime={review.date}>
          {new Date(review.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <span>&middot;</span>
        <span>{review.director}</span>
        <span>&middot;</span>
        <span>{review.year}</span>
        <span>&middot;</span>
        <span className="text-text-accent font-bold">{review.rating}/10</span>
      </div>
      <Link
        to={`/reviews/${review.slug}`}
        className="text-text-primary hover:text-text-accent hover:no-underline transition-colors"
      >
        <h2 className="text-xl font-bold mb-2">{review.title}</h2>
      </Link>
      <p className="text-sm text-text-secondary leading-relaxed mb-3">
        {review.excerpt}
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {review.tags.map((tag) => (
          <ReviewTagPill key={tag} tag={tag} />
        ))}
      </div>
      <Link
        to={`/reviews/${review.slug}`}
        className="text-xs font-bold text-text-accent uppercase tracking-wider"
      >
        Read More &rarr;
      </Link>
    </article>
  );
}
