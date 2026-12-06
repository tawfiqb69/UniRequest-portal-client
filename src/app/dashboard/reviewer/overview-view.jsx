"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, Inbox } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import StatsCard from "@/components/stats-card";
import { apiFetch } from "@/lib/api";

export default function ReviewerOverviewView() {
  const [state, setState] = useState({ loading: true, stats: null, error: "" });

  // Load the three numbers once when the page opens
  useEffect(() => {
    let ignore = false;

    apiFetch("/api/reviewer/stats")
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
          title="Awaiting Review"
          value={stats?.awaitingReview ?? 0}
          description="Submitted requests nobody has started"
          icon={Inbox}
          loading={loading}
        />
        <StatsCard
          title="Under My Review"
          value={stats?.underMyReview ?? 0}
          description="Requests you started and not yet decided"
          icon={ClipboardCheck}
          loading={loading}
        />
        <StatsCard
          title="Decided by Me"
          value={stats?.decidedByMe ?? 0}
          description="Requests you approved or rejected"
          icon={CheckCircle2}
          loading={loading}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/reviewer/queue" className={buttonVariants()}>
          Review Queue
        </Link>
        <Link href="/dashboard/reviewer/history" className={buttonVariants({ variant: "outline" })}>
          My Reviewed Requests
        </Link>
      </div>
    </div>
  );
}