import StatusBadge from "@/components/status-badge";

// Dot color follows the status color (full class names so Tailwind can find them)
const DOT_STYLES = {
  submitted: "text-submitted-foreground",
  "under-review": "text-under-review-foreground",
  approved: "text-approved-foreground",
  rejected: "text-rejected-foreground",
};

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

// Vertical timeline. The server sends oldest first, so the newest entry is last.
export default function HistoryTimeline({ items = [] }) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">No history yet.</p>;
  }

  return (
    <ol className="relative ml-2 border-l border-border">
      {items.map((item) => (
        <li key={item._id} className="relative pb-6 pl-6 last:pb-0">
          <span
            className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-current ring-4 ring-background ${
              DOT_STYLES[item.toStatus] || "text-muted-foreground"
            }`}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={item.toStatus} />
            <time dateTime={new Date(item.changedAt).toISOString()} className="text-xs text-muted-foreground">
              {formatDateTime(item.changedAt)}
            </time>
          </div>
          <p className="mt-1 text-sm">
            {item.fromStatus === null ? "Submitted" : "Changed"} by{" "}
            <span className="font-medium">{item.actorName}</span>{" "}
            <span className="text-muted-foreground">({item.actorRole})</span>
          </p>
          {item.remark && (
            <p className="mt-2 whitespace-pre-wrap rounded-lg bg-muted p-3 text-sm">{item.remark}</p>
          )}
        </li>
      ))}
    </ol>
  );
}