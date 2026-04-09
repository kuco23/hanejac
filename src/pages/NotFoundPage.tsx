import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold mb-4 text-text-accent">404</h1>
      <p className="text-text-secondary mb-8">Page not found.</p>
      <Link to="/" className="text-text-accent text-sm">
        &larr; Back to reviews
      </Link>
    </div>
  );
}
