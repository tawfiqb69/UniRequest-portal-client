import PageHeader from "@/components/page-header";
import HistoryView from "./history-view";

export const metadata = { title: "My Reviewed Requests | UniRequest" };

// Server component: shows the title and the client list.
export default function ReviewerHistoryPage() {
  return (
    <div>
      <PageHeader
        title="My Reviewed Requests"
        description="Requests you have approved or rejected, newest first."
      />
      <HistoryView />
    </div>
  );
}