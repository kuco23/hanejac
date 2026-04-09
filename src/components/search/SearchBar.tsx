import { useState, useEffect } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [input, setInput] = useState(value);

  useEffect(() => {
    setInput(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(input);
    }, 200);
    return () => clearTimeout(timer);
  }, [input, onChange]);

  return (
    <div className="relative">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search reviews..."
        className="w-full bg-bg-secondary border border-border-subtle rounded px-4 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-text-accent transition-colors font-mono"
      />
      {input && (
        <button
          onClick={() => setInput('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary text-sm"
        >
          &times;
        </button>
      )}
    </div>
  );
}
