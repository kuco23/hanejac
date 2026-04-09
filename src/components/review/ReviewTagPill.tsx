import { Link, useSearchParams } from 'react-router-dom';

export default function ReviewTagPill({ tag }: { tag: string }) {
  const [searchParams] = useSearchParams();
  const activeTag = searchParams.get('tag');
  const isActive = activeTag === tag;

  return (
    <Link
      to={isActive ? '/' : `/?tag=${encodeURIComponent(tag)}`}
      className={`inline-block px-2 py-0.5 text-xs border rounded hover:no-underline transition-colors ${
        isActive
          ? 'border-text-accent text-text-accent bg-text-accent/10'
          : 'border-border-subtle text-text-secondary hover:text-text-accent hover:border-text-accent'
      }`}
    >
      {tag}
    </Link>
  );
}
