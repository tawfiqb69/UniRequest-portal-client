import { Suspense } from "react";
import PageHeader from "@/components/page-header";
import QueueView from "./queue-view";

// Review Queue page. Suspense is needed because the view reads the URL (useSearchParams).
export default function ReviewQueuePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Review Queue"
        description="All student requests. Search by request no., title or student name."
      />
      <Suspense fallback={null}>
        <QueueView />
      </Suspense>
    </div>
  );
}