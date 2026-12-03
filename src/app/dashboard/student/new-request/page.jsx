import PageHeader from "@/components/page-header";
import RequestForm from "@/components/request-form";

export const metadata = { title: "New Request | UniRequest" };

// Server component: reads ?category= and passes it to the form
export default async function NewRequestPage({ searchParams }) {
  const { category } = await searchParams;

  return (
    <div>
      <PageHeader
        title="New Request"
        description="Choose a category, explain what you need and attach your documents."
      />
      <RequestForm initialCategoryId={typeof category === "string" ? category : ""} />
    </div>
  );
}