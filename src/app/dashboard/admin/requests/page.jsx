import { Suspense } from "react";
import PageHeader from "@/components/page-header";
import RequestsView from "./requests-view";

// Admin All Requests page. Suspense is needed because the view reads the URL (useSearchParams).
export default function AdminRequestsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Requests"
        description="Every request on the platform (read-only). Search by request no., title or student name."
      />
      <Suspense fallback={null}>
        <RequestsView />
      </Suspense>
    </div>
  );
}