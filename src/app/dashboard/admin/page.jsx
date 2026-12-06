import PageHeader from "@/components/page-header";
import AdminOverviewView from "./overview-view";

export const metadata = { title: "Admin Overview | UniRequest" };

// Admin overview: stats cards and charts (data comes from /api/admin/stats)
export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        description="Users and requests across the whole university."
      />
      <AdminOverviewView />
    </div>
  );
}