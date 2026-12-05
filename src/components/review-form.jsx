"use client";

import { useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { REMARK_MIN_LENGTH } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ConfirmDialog from "@/components/confirm-dialog";

const textareaClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// Remark box + Approve / Reject. A confirmation popup opens before saving.
// onDecided() tells the page to load the request again.
export default function ReviewForm({ requestId, requestNo, onDecided }) {
  const [remark, setRemark] = useState("");
  const [error, setError] = useState("");
  // "approved" or "rejected" while the popup is open, otherwise null
  const [pendingDecision, setPendingDecision] = useState(null);
  const [saving, setSaving] = useState(false);

  // Client check is only for a nice message. The server checks again.
  const handleChoose = (decision) => {
    if (remark.trim().length < REMARK_MIN_LENGTH) {
      setError(`Write a remark of at least ${REMARK_MIN_LENGTH} characters.`);
      return;
    }
    setError("");
    setPendingDecision(decision);
  };

  const handleConfirm = async () => {
    setSaving(true);
    try {
      const body = await apiFetch(`/api/reviewer/requests/${requestId}/decision`, {
        method: "PATCH",
        body: JSON.stringify({ decision: pendingDecision, remark: remark.trim() }),
      });
      toast.success(`${requestNo}: ${body.message}`);
      setPendingDecision(null);
      onDecided();
    } catch (err) {
      toast.error(err.message || "Could not save the decision.");
      setPendingDecision(null);
      // 403 or 409 means the request changed: load the real data again.
      if (err.status === 403 || err.status === 409) onDecided();
    } finally {
      setSaving(false);
    }
  };

  const isApprove = pendingDecision === "approved";

  return (
    <section className="mb-6 rounded-xl border bg-card p-5 shadow-card sm:p-6" aria-labelledby="review-heading">
      <h2 id="review-heading" className="text-lg font-semibold">Your decision</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Check the details and documents, then write a remark and approve or reject.
      </p>

      <div className="mt-4 space-y-1.5">
        <Label htmlFor="review-remark">Remark (required, at least {REMARK_MIN_LENGTH} characters)</Label>
        <textarea
          id="review-remark"
          rows={4}
          value={remark}
          onChange={(event) => setRemark(event.target.value)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "review-remark-error" : undefined}
          className={textareaClass}
        />
        {error && (
          <p id="review-remark-error" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <Button onClick={() => handleChoose("approved")}>Approve</Button>
        <Button variant="destructive" onClick={() => handleChoose("rejected")}>
          Reject
        </Button>
      </div>

      <ConfirmDialog
        open={pendingDecision !== null}
        onOpenChange={(open) => {
          if (!open && !saving) setPendingDecision(null);
        }}
        title={isApprove ? "Approve this request?" : "Reject this request?"}
        description="The decision is final. The student will see your remark, and it cannot be changed later."
        confirmLabel={isApprove ? "Approve" : "Reject"}
        destructive={!isApprove}
        loading={saving}
        onConfirm={handleConfirm}
      />
    </section>
  );
}