import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
        <Link to="/" className="text-text-primary hover:no-underline">
          <h1 className="text-2xl font-bold tracking-widest uppercase m-0">
            HANEJAC
          </h1>
        </Link>
        <div className="flex items-center gap-6 text-sm text-text-secondary">
          <Link to="/" className="hover:text-text-primary transition-colors">
            Reviews
          </Link>
          <button
            onClick={toggle}
            className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
