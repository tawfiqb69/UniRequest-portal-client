import { requireSession } from "@/lib/session";
import DashboardShell from "@/components/dashboard/dashboard-shell";

// Every dashboard page needs a logged-in user. The role layouts below this one check the exact role.
const DashboardLayout = async ({ children }) => {
  const session = await requireSession();
  return <DashboardShell role={session.user.role}>{children}</DashboardShell>;
};

export default DashboardLayout;