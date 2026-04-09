export default function Footer() {
  return (
    <footer className="border-t border-border-subtle mt-auto">
      <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-text-secondary">
        <p>&copy; {new Date().getFullYear()} Hanejac Movie Reviews</p>
      </div>
    </footer>
  );
}
