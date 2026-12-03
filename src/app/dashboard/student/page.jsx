import PageHeader from "@/components/page-header";
import StudentOverviewView from "./overview-view";

export const metadata = { title: "Student Dashboard | UniRequest" };

export default function StudentDashboardPage() {
  return (
    <div>
      <PageHeader title="Overview" description="A quick look at your requests." />
      <StudentOverviewView />
    </div>
  );
}