"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import StatsCard from "@/components/stats-card";
import { apiFetch } from "@/lib/api"; // CHANGE IF NEEDED: same import as the other pages

export default function StudentOverviewView() {
  const [state, setState] = useState({ loading: true, stats: null, error: "" });

  useEffect(() => {
    let ignore = false;

    apiFetch("/api/requests/my/stats")
      .then((res) => {
        if (!ignore) setState({ loading: false, stats: res.data, error: "" });
      })
      .catch((error) => {
        if (!ignore) {
          setState({ loading: false, stats: null, error: error.message || "Could not load your stats" });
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

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Requests"
          value={stats?.total ?? 0}
          description="All requests you have submitted"
          icon={FileText}
          loading={loading}
        />
        <StatsCard
          title="Pending Requests"
          value={stats?.pending ?? 0}
          description="Submitted or under review"
          icon={Clock}
          loading={loading}
        />
        <StatsCard
          title="Approved Requests"
          value={stats?.approved ?? 0}
          description="Requests approved by a reviewer"
          icon={CheckCircle2}
          loading={loading}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/student/new-request" className={buttonVariants()}>
          New Request
        </Link>
        <Link href="/dashboard/student/requests" className={buttonVariants({ variant: "outline" })}>
          View My Requests
        </Link>
      </div>
    </div>
  );
}