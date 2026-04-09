import { Link, useSearchParams } from 'react-router-dom';

export default function ReviewTagPill({ tag }: { tag: string }) {
  const [searchParams] = useSearchParams();
  const activeTag = searchParams.get('tag');
  const isActive = activeTag === tag;

  return (
    <Link
      to={isActive ? '/' : `/?tag=${encodeURIComponent(tag)}`}
      className={`inline-block px-2 py-0.5 text-xs border hover:no-underline transition-colors ${
        isActive
          ? 'border-text-primary text-text-primary bg-text-primary/5'
          : 'border-border-subtle text-text-secondary hover:text-text-primary hover:border-text-primary'
      }`}
    >
      {tag}
    </Link>
  );
}
