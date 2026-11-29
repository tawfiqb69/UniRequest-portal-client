// One mini tracking line: 3 dots, filled up to "step"
function TrackingLine({ step, dotClass }) {
  const labels = ["Submitted", "Under Review", "Decision"];

  return (
    <div className="mt-4 flex items-center">
      {labels.map((label, index) => {
        const reached = index < step;
        return (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <span
              className={`size-2.5 rounded-full ${
                reached ? dotClass : "bg-muted-foreground/30"
              }`}
            />
            {index < labels.length - 1 && (
              <span
                className={`mx-1 h-0.5 flex-1 rounded ${
                  index < step - 1 ? dotClass : "bg-muted-foreground/20"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// One document card
function StackCard({ className, requestNo, title, status }) {
  return (
    <div
      className={`absolute w-[88%] rounded-xl border bg-card p-5 shadow-card ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">
          {requestNo}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.chipClass}`}
        >
          <span className={`size-1.5 rounded-full ${status.dotClass}`} />
          {status.label}
        </span>
      </div>
      <p className="mt-3 font-semibold">{title}</p>
      <TrackingLine step={status.step} dotClass={status.dotClass} />
    </div>
  );
}

const SUBMITTED = {
  label: "Submitted",
  step: 1,
  chipClass: "bg-submitted text-submitted-foreground border-submitted-border",
  dotClass: "bg-submitted-foreground",
};
const UNDER_REVIEW = {
  label: "Under Review",
  step: 2,
  chipClass:
    "bg-under-review text-under-review-foreground border-under-review-border",
  dotClass: "bg-under-review-foreground",
};
const APPROVED = {
  label: "Approved",
  step: 3,
  chipClass: "bg-approved text-approved-foreground border-approved-border",
  dotClass: "bg-approved-foreground",
};

export default function RequestStack() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[340px] w-full max-w-sm"
    >
      <StackCard
        className="left-0 top-0 -rotate-3"
        requestNo="URP-2026-0007"
        title="Lab Access Request"
        status={APPROVED}
      />
      <StackCard
        className="right-0 top-[88px] rotate-2"
        requestNo="URP-2026-0011"
        title="Certificate Request"
        status={UNDER_REVIEW}
      />
      <StackCard
        className="left-4 top-[176px]"
        requestNo="URP-2026-0014"
        title="Recommendation Letter"
        status={SUBMITTED}
      />
    </div>
  );
}