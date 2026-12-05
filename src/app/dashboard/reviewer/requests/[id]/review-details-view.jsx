"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import AttachmentList from "@/components/attachment-list";
import HistoryTimeline from "@/components/history-timeline";
import StatusBadge from "@/components/status-badge";
import { apiFetch } from "@/lib/api";
import { REQUEST_STATUS } from "@/lib/constants";

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

// Highlight colors for the final remark (status colors, because it is a status result)
const REMARK_STYLES = {
  approved: "border-approved-border bg-approved text-approved-foreground",
  rejected: "border-rejected-border bg-rejected text-rejected-foreground",
};

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs uppercase text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{children}</dd>
    </div>
  );
}

export default function ReviewDetailsView({ id }) {
  // The result is saved together with the id it belongs to ("loading" = ids differ)
  const [result, setResult] = useState({ id: null, request: null, history: [], historyFailed: false, error: "" });

  useEffect(() => {
    let ignore = false;

    // Details and history are loaded together
    Promise.allSettled([apiFetch(`/api/reviewer/requests/${id}`), apiFetch(`/api/requests/${id}/history`)]).then(
      ([details, history]) => {
        if (ignore) return;

        if (details.status === "rejected") {
          setResult({ id, request: null, history: [], historyFailed: false, error: "not-available" });
          return;
        }

        setResult({
          id,
          request: details.value.data,
          history: history.status === "fulfilled" ? history.value.data || [] : [],
          historyFailed: history.status === "rejected",
          error: "",
        });
      }
    );

    return () => {
      ignore = true;
    };
  }, [id]);

  const loading = result.id !== id;
  const { request, history, historyFailed, error } = result;

  const backLink = (
    <Link href="/dashboard/reviewer/queue" className={`${buttonVariants({ variant: "outline", size: "sm" })} mb-6`}>
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to Review Queue
    </Link>
  );

  if (loading) {
    return (
      <div aria-busy="true" aria-label="Loading request" className="space-y-4">
        <div className="h-48 animate-pulse rounded-xl bg-muted" />
        <div className="h-32 animate-pulse rounded-xl bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  // Missing id or the server is down: one safe message
  if (error) {
    return (
      <div>
        {backLink}
        <div role="alert" className="rounded-xl border bg-card p-8 text-center shadow-card">
          <h1 className="text-2xl font-bold">Request not found</h1>
          <p className="mt-2 text-muted-foreground">
            This request does not exist, or it could not be loaded.
          </p>
        </div>
      </div>
    );
  }

  const isDecided =
    request.status === REQUEST_STATUS.APPROVED || request.status === REQUEST_STATUS.REJECTED;

  // The review form is only for the reviewer who started the review (built in M4.5)
  const canReview = request.status === REQUEST_STATUS.UNDER_REVIEW && request.startedByMe;

  return (
    <div>
      {backLink}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{request.requestNo}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{request.title}</h1>
        </div>
        <StatusBadge status={request.status} />
      </div>

      {/* Final remark: highlighted box */}
      {isDecided && request.reviewerRemark && (
        <section
          aria-labelledby="remark-heading"
          className={`mb-6 rounded-xl border p-5 ${REMARK_STYLES[request.status]}`}
        >
          <h2 id="remark-heading" className="text-sm font-semibold">
            Reviewer remark ({request.status === REQUEST_STATUS.APPROVED ? "Approved" : "Rejected"})
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm">{request.reviewerRemark}</p>
          <p className="mt-3 text-xs">
            By {request.reviewerName || "a reviewer"} on {formatDate(request.decidedAt)}
          </p>
        </section>
      )}

      {/* Status notes */}
      {request.status === REQUEST_STATUS.SUBMITTED && (
        <p className="mb-6 rounded-xl border bg-card p-4 text-sm shadow-card">
          This request is waiting. Go back to the queue and click Start Review to begin.
        </p>
      )}
      {request.status === REQUEST_STATUS.UNDER_REVIEW && !request.startedByMe && (
        <p className="mb-6 rounded-xl border bg-card p-4 text-sm shadow-card">
          This request is being reviewed by{" "}
          <span className="font-medium">{request.reviewerName || "another reviewer"}</span>. You can view it, but
          only that reviewer can approve or reject it.
        </p>
      )}

      {/* M4.5: the remark form (Approve / Reject) will replace this note */}
      {canReview && (
        <section className="mb-6 rounded-xl border bg-card p-5 shadow-card sm:p-6" aria-labelledby="review-heading">
          <h2 id="review-heading" className="text-lg font-semibold">Your decision</h2>
          <p className="mt-2 text-sm text-muted-foreground">The review form will appear here.</p>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border bg-card p-5 shadow-card sm:p-6" aria-labelledby="student-heading">
            <h2 id="student-heading" className="text-lg font-semibold">Student information</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Detail label="Name">{request.studentName}</Detail>
              <Detail label="Email">{request.studentEmail}</Detail>
              <Detail label="Student ID">{request.studentId}</Detail>
              <Detail label="Department">{request.department || "-"}</Detail>
            </dl>
          </section>

          <section className="rounded-xl border bg-card p-5 shadow-card sm:p-6" aria-labelledby="details-heading">
            <h2 id="details-heading" className="text-lg font-semibold">Request details</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Detail label="Category">{request.categoryName}</Detail>
              <Detail label="Submitted on">{formatDate(request.createdAt)}</Detail>
              <Detail label="Needed by">{formatDate(request.neededBy)}</Detail>
              <Detail label="Reviewer">{request.reviewerName || "Not assigned"}</Detail>
            </dl>
            <h3 className="mt-6 text-xs uppercase text-muted-foreground">Description</h3>
            <p className="mt-1 whitespace-pre-wrap text-sm">{request.description}</p>
          </section>

          <section className="rounded-xl border bg-card p-5 shadow-card sm:p-6" aria-labelledby="documents-heading">
            <h2 id="documents-heading" className="mb-4 text-lg font-semibold">Supporting documents</h2>
            <AttachmentList attachments={request.attachments} />
          </section>
        </div>

        <section
          className="h-fit rounded-xl border bg-card p-5 shadow-card sm:p-6"
          aria-labelledby="history-heading"
        >
          <h2 id="history-heading" className="mb-4 text-lg font-semibold">History</h2>
          {historyFailed ? (
            <p className="text-sm text-destructive">Could not load the history. Please reload the page.</p>
          ) : (
            <HistoryTimeline items={history} />
          )}
        </section>
      </div>
    </div>
  );
}