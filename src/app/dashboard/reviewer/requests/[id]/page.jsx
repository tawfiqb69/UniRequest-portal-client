import ReviewDetailsView from "./review-details-view";

export const metadata = { title: "Review Request | UniRequest" };

// Server component: reads the id from the URL (params is async in this Next.js version)
export default async function ReviewRequestPage({ params }) {
  const { id } = await params;
  return <ReviewDetailsView id={id} />;
}