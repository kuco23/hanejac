export default function LoadingSpinner() {
  return (
    <div className="flex justify-center py-12">
      <div className="w-6 h-6 border-2 border-border-subtle border-t-text-primary rounded-full animate-spin" />
    </div>
  );
}
