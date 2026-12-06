"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, FileText, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import StatsCard from "@/components/stats-card";
import CountChart from "@/components/count-chart";
import { apiFetch } from "@/lib/api";
import { REQUEST_STATUS_LABELS } from "@/lib/constants";

// "2026-12" -> "Dec 2026"
const monthLabel = (key) =>
  new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function AdminOverviewView() {
  const [state, setState] = useState({ loading: true, stats: null, error: "" });

  // Load all numbers and chart data once when the page opens
  useEffect(() => {
    let ignore = false;

    apiFetch("/api/admin/stats")
      .then((res) => {
        if (!ignore) setState({ loading: false, stats: res.data, error: "" });
      })
      .catch((error) => {
        if (!ignore) {
          setState({ loading: false, stats: null, error: error.message || "Could not load the stats" });
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const { loading, stats, error } = state;

  if (error) {
    return (
      <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
        {error}
      </p>
    );
  }

  // Turn the server data into the { name, value } shape the chart needs
  const statusData = (stats?.byStatus || []).map((row) => ({
    name: REQUEST_STATUS_LABELS[row.status] || row.status,
    value: row.count,
  }));
  const categoryData = (stats?.byCategory || []).map((row) => ({ name: row.name, value: row.count }));
  const monthlyData = (stats?.monthly || []).map((row) => ({ name: monthLabel(row.month), value: row.count }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Users"
          value={stats?.totalUsers ?? 0}
          description="Students, reviewers and admins"
          icon={Users}
          loading={loading}
        />
        <StatsCard
          title="Total Requests"
          value={stats?.totalRequests ?? 0}
          description="Every request ever submitted"
          icon={FileText}
          loading={loading}
        />
        <StatsCard
          title="Pending Requests"
          value={stats?.pendingRequests ?? 0}
          description="Submitted or under review"
          icon={Clock}
          loading={loading}
        />
      </div>

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2" aria-busy="true" aria-label="Loading charts">
          <div className="h-72 animate-pulse rounded-xl bg-muted" />
          <div className="h-72 animate-pulse rounded-xl bg-muted" />
        </div>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <CountChart
              title="Requests by status"
              description="How many requests are in each stage."
              data={statusData}
            />
            <CountChart
              title="Requests by category"
              description="The busiest categories (top 10)."
              data={categoryData}
              horizontal
            />
          </div>
          <CountChart
            title="Monthly submissions"
            description="Requests submitted in the last 6 months."
            data={monthlyData}
          />
        </>
      )}

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/admin/requests" className={buttonVariants()}>
          All Requests
        </Link>
        <Link href="/dashboard/admin/users" className={buttonVariants({ variant: "outline" })}>
          Manage Users
        </Link>
        <Link href="/dashboard/admin/categories" className={buttonVariants({ variant: "outline" })}>
          Manage Categories
        </Link>
      </div>
    </div>
  );
}