import AdminRequestDetailsView from "./admin-request-details-view";

export const metadata = { title: "Request Details | UniRequest" };

// Server component: reads the id from the URL (params is async in this Next.js version)
export default async function AdminRequestPage({ params }) {
  const { id } = await params;
  return <AdminRequestDetailsView id={id} />;
}