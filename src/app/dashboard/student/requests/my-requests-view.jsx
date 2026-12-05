"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import EmptyState from "@/components/empty-state"; 
import RequestFilters from "@/components/request-filters";
import StatusBadge from "@/components/status-badge";
import { apiFetch } from "@/lib/api"; 

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "-";

export default function MyRequestsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();

  const [categories, setCategories] = useState([]);
  // We save the result together with the query it belongs to.
  // "loading" = the saved query is not the current URL query.
  const [result, setResult] = useState({ query: null, items: [], error: "" });

  // Categories for the filter dropdown (loaded once)
  useEffect(() => {
    let ignore = false;
    apiFetch("/api/categories")
      .then((res) => {
        if (!ignore) setCategories(res.data || []);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  // Load the list again every time the URL query changes
  useEffect(() => {
    let ignore = false;

    apiFetch(`/api/requests/my${queryString ? `?${queryString}` : ""}`)
      .then((res) => {
        if (!ignore)
          setResult({ query: queryString, items: res.data || [], error: "" });
      })
      .catch((error) => {
        if (!ignore) {
          setResult({
            query: queryString,
            items: [],
            error: error.message || "Could not load your requests",
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [queryString]);

  const loading = result.query !== queryString;
  const hasFilters = queryString !== "";
  const detailsHref = (id) => `/dashboard/student/requests/${id}`;

  return (
    <div>
      <RequestFilters categories={categories} />

      {loading && (
        <div
          className="space-y-3"
          aria-busy="true"
          aria-label="Loading requests"
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-16 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      )}

      {!loading && result.error && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm"
        >
          <p className="text-destructive">{result.error}</p>
          {hasFilters && (
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => router.replace("/dashboard/student/requests")}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}

      {!loading && !result.error && result.items.length === 0 && (
        <EmptyState
          title={
            hasFilters
              ? "No requests match your filters"
              : "You have no requests yet"
          }
          description={
            hasFilters
              ? "Try a different search or clear the filters."
              : "Choose a category and submit your first request."
          }
        >
          {hasFilters ? (
            <Button
              variant="outline"
              onClick={() => router.replace("/dashboard/student/requests")}
            >
              Clear filters
            </Button>
          ) : (
            <Link
              href="/dashboard/student/new-request"
              className={buttonVariants()}
            >
              New Request
            </Link>
          )}
        </EmptyState>
      )}

      {!loading && !result.error && result.items.length > 0 && (
        <>
          {/* Table: tablet and desktop */}
          <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Your requests</caption>
              <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Request no.
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Category
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Title
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Submitted
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Reviewer
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {result.items.map((item) => (
                  <tr key={item._id}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium">
                      {item.requestNo}
                    </td>
                    <td className="px-4 py-3">{item.categoryName}</td>
                    <td
                      className="max-w-xs truncate px-4 py-3"
                      title={item.title}
                    >
                      {item.title}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {item.reviewerName || "Not assigned"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={detailsHref(item._id)}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: mobile */}
          <ul className="space-y-3 md:hidden">
            {result.items.map((item) => (
              <li
                key={item._id}
                className="rounded-xl border bg-card p-4 shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">{item.requestNo}</p>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">
                  {item.categoryName}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Submitted {formatDate(item.createdAt)} · Reviewer:{" "}
                  {item.reviewerName || "Not assigned"}
                </p>
                <Link
                  href={detailsHref(item._id)}
                  className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-3`}
                >
                  View Details
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
