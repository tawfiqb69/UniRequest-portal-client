import { REQUEST_STATUS_LABELS } from "@/lib/constants";

// Full class names are written out so Tailwind can find them.
const STYLES = {
  submitted: "border-submitted-border bg-submitted text-submitted-foreground",
  "under-review": "border-under-review-border bg-under-review text-under-review-foreground",
  approved: "border-approved-border bg-approved text-approved-foreground",
  rejected: "border-rejected-border bg-rejected text-rejected-foreground",
};

// Same colors on every dashboard. The text label is always shown (never color only).
export default function StatusBadge({ status }) {
  const style = STYLES[status] || "border bg-muted text-muted-foreground";
  const label = REQUEST_STATUS_LABELS[status] || status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}