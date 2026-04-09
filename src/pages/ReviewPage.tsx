import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { useReviewContent } from '../hooks/useReviewContent';
import { useReviewIndex } from '../hooks/useReviewIndex';
import ReviewTagPill from '../components/review/ReviewTagPill';
import LoadingSpinner from '../components/ui/LoadingSpinner';

function RelatedReviews({ currentSlug, tags }: { currentSlug: string; tags: string[] }) {
  const { reviews } = useReviewIndex();

  const related = reviews
    .filter((r) => r.slug !== currentSlug)
    .map((r) => ({
      ...r,
      overlap: r.tags.filter((t) => tags.includes(t)).length,
    }))
    .filter((r) => r.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="mt-12">
      <h3 className="text-lg font-bold mb-4 text-text-primary">Related Reviews</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        {related.map((r) => (
          <Link
            key={r.slug}
            to={`/reviews/${r.slug}`}
            className="block p-4 border border-border-subtle hover:border-text-primary hover:no-underline transition-colors"
          >
            <h4 className="text-sm font-bold text-text-primary mb-1">{r.title}</h4>
            <p className="text-xs text-text-secondary">{r.director} &middot; {r.year}</p>
            <p className="text-xs text-text-primary font-bold mt-1">{r.rating}/10</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function ReviewPage() {
  const { slug } = useParams<{ slug: string }>();
  const { review, loading, error } = useReviewContent(slug);

  if (loading) return <LoadingSpinner />;
  if (error || !review) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Review Not Found</h2>
        <p className="text-text-secondary mb-6">The review you're looking for doesn't exist.</p>
        <Link to="/" className="text-text-primary underline">
          &larr; Back to all reviews
        </Link>
      </div>
    );
  }

  const { meta, body } = review;

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {meta.image && (
        <div className="mb-8 rounded-lg overflow-hidden bg-bg-secondary aspect-video flex items-center justify-center">
          <img
            src={meta.image}
            alt={meta.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-4">{meta.title}</h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary mb-4">
          <time dateTime={meta.date}>
            {new Date(meta.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span>&middot;</span>
          <span>{meta.director}</span>
          <span>&middot;</span>
          <span>{meta.year}</span>
          {meta.runtime && (
            <>
              <span>&middot;</span>
              <span>{meta.runtime} min</span>
            </>
          )}
          <span>&middot;</span>
          <span className="text-text-primary font-bold text-lg">{meta.rating}/10</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {meta.tags.map((tag) => (
            <ReviewTagPill key={tag} tag={tag} />
          ))}
        </div>
      </header>

      <hr className="border-border-subtle mb-8" />

      <div className="prose max-w-none">
        <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
          {body}
        </Markdown>
      </div>

      <hr className="border-border-subtle mt-8" />

      <RelatedReviews currentSlug={meta.slug} tags={meta.tags} />

      <div className="mt-12 pb-8">
        <Link to="/" className="text-text-primary text-sm underline">
          &larr; Back to all reviews
        </Link>
      </div>
    </article>
  );
}
