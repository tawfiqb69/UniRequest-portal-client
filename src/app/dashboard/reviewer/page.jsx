import PageHeader from "@/components/page-header";
import ReviewerOverviewView from "./overview-view";

export const metadata = { title: "Reviewer Dashboard | UniRequest" };

export default function ReviewerDashboardPage() {
  return (
    <div>
      <PageHeader title="Overview" description="A quick look at the review work." />
      <ReviewerOverviewView />
    </div>
  );
}