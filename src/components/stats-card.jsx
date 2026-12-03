// One number card for dashboard overviews.
// Uses neutral brand colors only: status colors are reserved for request status.
export default function StatsCard({ title, value, description, icon: Icon, loading = false }) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {Icon && (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
      </div>

      {loading ? (
        <div className="mt-3 h-9 w-16 animate-pulse rounded bg-muted" aria-label="Loading" />
      ) : (
        <p className="mt-3 text-3xl font-bold sm:text-4xl">{value}</p>
      )}

      {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
    </div>
  );
}