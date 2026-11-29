// A gray pulsing block
const Block = ({ className }) => (
  <div className={`animate-pulse rounded-lg bg-muted ${className}`} />
);

export default function PageLoader({ variant = "public" }) {
  if (variant === "dashboard") {
    return (
      <div className="space-y-6" role="status" aria-label="Loading">
        <Block className="h-8 w-56" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Block key={n} className="h-28" />
          ))}
        </div>
        <Block className="h-64" />
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  return (
    <div
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      role="status"
      aria-label="Loading"
    >
      <Block className="h-9 w-72" />
      <Block className="mt-4 h-5 w-full max-w-lg" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Block key={n} className="h-64" />
        ))}
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}