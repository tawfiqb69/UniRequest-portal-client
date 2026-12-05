"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";
import EmptyState from "@/components/empty-state";
import StatusBadge from "@/components/status-badge";

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";

export default function HistoryView() {
  // null = still loading
  const [result, setResult] = useState({ done: false, items: [], error: "" });

  // Load the list once when the page opens
  useEffect(() => {
    let ignore = false;
    apiFetch("/api/reviewer/history")
      .then((body) => {
        if (!ignore) setResult({ done: true, items: body.data || [], error: "" });
      })
      .catch((error) => {
        if (!ignore) {
          setResult({ done: true, items: [], error: error.message || "Could not load your history." });
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  const { done, items, error } = result;
  const detailsHref = (id) => `/dashboard/reviewer/requests/${id}`;

  if (!done) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading history">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-16 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="You have not decided any request yet"
        description="Requests you approve or reject will appear here."
      >
        <Link href="/dashboard/reviewer/queue" className={buttonVariants()}>
          Go to Review Queue
        </Link>
      </EmptyState>
    );
  }

  return (
    <>
      {/* Table: tablet and desktop */}
      <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Requests you decided</caption>
          <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Request no.</th>
              <th scope="col" className="px-4 py-3 font-medium">Student</th>
              <th scope="col" className="px-4 py-3 font-medium">Title</th>
              <th scope="col" className="px-4 py-3 font-medium">Decision</th>
              <th scope="col" className="px-4 py-3 font-medium">Remark</th>
              <th scope="col" className="px-4 py-3 font-medium">Decided on</th>
              <th scope="col" className="px-4 py-3 font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((item) => (
              <tr key={item._id}>
                <td className="whitespace-nowrap px-4 py-3 font-medium">{item.requestNo}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{item.studentName}</p>
                  <p className="text-xs text-muted-foreground">{item.studentId}</p>
                </td>
                <td className="max-w-50 truncate px-4 py-3" title={item.title}>{item.title}</td>
                <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                <td className="max-w-65 truncate px-4 py-3" title={item.reviewerRemark}>
                  {item.reviewerRemark}
                </td>
                <td className="whitespace-nowrap px-4 py-3">{formatDate(item.decidedAt)}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={detailsHref(item._id)} className={buttonVariants({ variant: "outline", size: "sm" })}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards: mobile */}
      <ul className="space-y-3 md:hidden">
        {items.map((item) => (
          <li key={item._id} className="rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium">{item.requestNo}</p>
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-2 font-medium">{item.title}</p>
            <p className="text-sm text-muted-foreground">
              {item.studentName} · {item.studentId}
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm">{item.reviewerRemark}</p>
            <p className="mt-2 text-xs text-muted-foreground">Decided on {formatDate(item.decidedAt)}</p>
            <Link href={detailsHref(item._id)} className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-3`}>
              View
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}