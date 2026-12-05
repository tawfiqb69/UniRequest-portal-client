"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { REQUEST_STATUS } from "@/lib/constants";
import { Button, buttonVariants } from "@/components/ui/button";
import StatusBadge from "@/components/status-badge";
import EmptyState from "@/components/empty-state";
import RequestFilters from "@/components/request-filters";

// Show a date as 05 Dec 2026. Empty values show a dash.
const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Pick the ONE valid action for a request (assignment rule).
// The server still checks everything; this only chooses what to show.
function QueueAction({ item, onStart, startingId }) {
  // submitted -> Start Review
  if (item.status === REQUEST_STATUS.SUBMITTED) {
    const isStarting = startingId === item._id;
    return (
      <Button
        size="sm"
        disabled={startingId !== null}
        onClick={() => onStart(item)}
      >
        {isStarting ? "Starting..." : "Start Review"}
      </Button>
    );
  }

  const href = `/dashboard/reviewer/requests/${item._id}`;

  // under-review and started by me -> Review
  if (item.status === REQUEST_STATUS.UNDER_REVIEW && item.startedByMe) {
    return (
      <Link href={href} className={buttonVariants({ size: "sm" })}>
        Review
      </Link>
    );
  }

  // under-review by another reviewer, approved, rejected -> View only
  return (
    <Link href={href} className={buttonVariants({ variant: "outline", size: "sm" })}>
      View
    </Link>
  );
}

export default function QueueView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  const [categories, setCategories] = useState([]);
  // The result is saved together with the query it belongs to.
  // If the saved query differs from the current one, we are still loading.
  const [result, setResult] = useState({ query: null, items: [], error: "" });
  // Changing this number loads the list again (used after Start Review).
  const [reloadKey, setReloadKey] = useState(0);
  // The id of the request being started (null = none).
  const [startingId, setStartingId] = useState(null);

  // Load the active categories for the filter dropdown (public route).
  useEffect(() => {
    let ignore = false;
    apiFetch("/api/categories")
      .then((body) => {
        if (!ignore) setCategories(body.data || []);
      })
      .catch(() => {
        if (!ignore) setCategories([]);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Load the queue from the server when the URL query changes or after a reload.
  useEffect(() => {
    let ignore = false;
    apiFetch(`/api/reviewer/requests${query ? `?${query}` : ""}`)
      .then((body) => {
        if (!ignore) setResult({ query, items: body.data || [], error: "" });
      })
      .catch((error) => {
        if (!ignore) {
          setResult({ query, items: [], error: error.message || "Could not load the queue." });
        }
      });
    return () => {
      ignore = true;
    };
  }, [query, reloadKey]);

  // Start the review. The server decides; we only show the result.
  const handleStart = async (item) => {
    setStartingId(item._id);
    try {
      await apiFetch(`/api/reviewer/requests/${item._id}/start`, { method: "PATCH" });
      toast.success(`Review started for ${item.requestNo}`);
    } catch (error) {
      // For example 409: another reviewer was faster.
      toast.error(error.message || "Could not start the review.");
    } finally {
      setStartingId(null);
      // Load the list again so the row shows the real status.
      setReloadKey((number) => number + 1);
    }
  };

  const loading = result.query !== query;
  const { items, error } = result;
  const hasFilters = query.length > 0;
  const clearFilters = () => router.replace(pathname);

  return (
    <div>
      <RequestFilters
        categories={categories}
        searchLabel="Search by request no., title or student name"
      />

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-3" aria-busy="true" aria-label="Loading requests">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-16 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      )}

      {/* Error box */}
      {!loading && error && (
        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <p className="text-destructive">{error}</p>
          {hasFilters && (
            <Button variant="outline" size="sm" className="mt-3" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      )}

      {/* Empty states (EmptyState takes the button as children) */}
      {!loading && !error && items.length === 0 && (
        <EmptyState
          title={hasFilters ? "No requests match your filters" : "No requests to review yet"}
          description={
            hasFilters
              ? "Try a different search or clear the filters."
              : "New student requests will appear here."
          }
        >
          {hasFilters && (
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </EmptyState>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Review queue</caption>
              <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Request no.</th>
                  <th scope="col" className="px-4 py-3 font-medium">Student</th>
                  <th scope="col" className="px-4 py-3 font-medium">Category</th>
                  <th scope="col" className="px-4 py-3 font-medium">Title</th>
                  <th scope="col" className="px-4 py-3 font-medium">Needed by</th>
                  <th scope="col" className="px-4 py-3 font-medium">Submitted</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    <span className="sr-only">Action</span>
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
                    <td className="px-4 py-3">{item.categoryName}</td>
                    <td className="max-w-55 truncate px-4 py-3" title={item.title}>
                      {item.title}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{formatDate(item.neededBy)}</td>
                    <td className="whitespace-nowrap px-4 py-3">{formatDate(item.createdAt)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <QueueAction item={item} onStart={handleStart} startingId={startingId} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="space-y-3 md:hidden">
            {items.map((item) => (
              <li key={item._id} className="rounded-xl border bg-card p-4 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">{item.requestNo}</p>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.categoryName}</p>
                <p className="mt-2 text-sm">
                  {item.studentName}
                  <span className="text-muted-foreground"> · {item.studentId}</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Needed by {formatDate(item.neededBy)} · Submitted {formatDate(item.createdAt)}
                </p>
                <div className="mt-3">
                  <QueueAction item={item} onStart={handleStart} startingId={startingId} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}