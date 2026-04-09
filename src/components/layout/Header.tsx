import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
        <Link to="/" className="text-text-primary hover:no-underline">
          <h1 className="text-2xl font-bold tracking-widest uppercase m-0">
            HANEJAC
          </h1>
        </Link>
        <nav className="flex gap-6 text-sm text-text-secondary">
          <Link to="/" className="hover:text-text-primary transition-colors">
            Reviews
          </Link>
        </nav>
      </div>
    </header>
  );
}
