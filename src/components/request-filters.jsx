"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REQUEST_SORT_OPTIONS, REQUEST_STATUS_LABELS } from "@/lib/constants";

const selectClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// The URL is the single source of truth: ?search=&status=&category=&from=&to=&sort=
// Changing a filter changes the URL, and the page loads the list again from the server.
export default function RequestFilters({
  categories = [],
  searchLabel = "Search by request no. or title",
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Only the search box keeps local text (it is applied on Search / Enter)
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const status = searchParams.get("status") || "";
  const category = searchParams.get("category") || "";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const sort = searchParams.get("sort") || "newest";

  const hasFilters = Boolean(searchParams.get("search") || status || category || from || to || searchParams.get("sort"));

  // Change some parameters and keep the others. Empty value = remove it from the URL.
  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    const text = next.toString();
    router.replace(text ? `${pathname}?${text}` : pathname);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    updateParams({ search: search.trim() });
  };

  const handleClear = () => {
    setSearch("");
    router.replace(pathname);
  };

  return (
    <div className="mb-6 space-y-4 rounded-xl border bg-card p-4 shadow-card">
      <form onSubmit={handleSearch} className="flex gap-2" role="search">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            aria-label={searchLabel}
            placeholder={searchLabel}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-1.5">
          <Label htmlFor="filter-status">Status</Label>
          <select
            id="filter-status"
            value={status}
            onChange={(event) => updateParams({ status: event.target.value })}
            className={selectClass}
          >
            <option value="">All statuses</option>
            {Object.entries(REQUEST_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="filter-category">Category</Label>
          <select
            id="filter-category"
            value={category}
            onChange={(event) => updateParams({ category: event.target.value })}
            className={selectClass}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="filter-from">From date</Label>
          <Input
            id="filter-from"
            type="date"
            value={from}
            max={to || undefined}
            onChange={(event) => updateParams({ from: event.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="filter-to">To date</Label>
          <Input
            id="filter-to"
            type="date"
            value={to}
            min={from || undefined}
            onChange={(event) => updateParams({ to: event.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="filter-sort">Sort by</Label>
          <select
            id="filter-sort"
            value={sort}
            onChange={(event) => updateParams({ sort: event.target.value === "newest" ? "" : event.target.value })}
            className={selectClass}
          >
            {REQUEST_SORT_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <Button type="button" variant="outline" size="sm" onClick={handleClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}