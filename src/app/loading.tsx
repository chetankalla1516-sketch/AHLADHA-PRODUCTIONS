export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="flex flex-col items-center gap-4 text-text-muted">
        <div className="w-10 h-10 rounded-full bg-border animate-pulse"></div>
        <p className="text-sm">Loading...</p>
      </div>
    </div>
  );
}
