import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, FileText } from "lucide-react";
import CategoryIcon from "@/components/category-icon";
import EmptyState from "@/components/empty-state";
import RequestButton from "@/components/request-button";
import { serverFetch } from "@/lib/server-fetch";

// Simple steps shown to every student (same for all categories)
const INSTRUCTIONS = [
  "Sign in with your student account.",
  "Fill in the request form with a clear title and details.",
  "Upload the required documents (PDF, JPG or PNG, up to 5 MB each).",
  "Track the status on your dashboard and read the reviewer's remark.",
];

export default async function CategoryDetailsPage({ params }) {
  // In Next.js 16 params is async
  const { id } = await params;

  const result = await serverFetch(`/api/categories/${id}`);

  // Missing or inactive category -> the Not Found page
  if (result.status === 404) notFound();

  if (!result.ok) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Could not load this category"
          description="Something went wrong. Please try again in a moment."
        />
      </main>
    );
  }

  const category = result.data;
  const documents = category.requiredDocuments ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Link
        href="/categories"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to categories
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* Left: full information */}
        <div className="space-y-10 lg:col-span-2">
          <div className="flex items-start gap-4">
            <CategoryIcon icon={category.icon} name={category.name} size="lg" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-3 text-muted-foreground">
                {category.description}
              </p>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-semibold">Required documents</h2>
            {documents.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                No documents are required for this category. You may still
                attach supporting files.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-3 rounded-lg border bg-card px-4 py-3 text-sm"
                  >
                    <FileText
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {doc}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="text-xl font-semibold">How to apply</h2>
            <ol className="mt-4 space-y-3">
              {INSTRUCTIONS.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Right: summary + submit button */}
        <aside className="h-fit space-y-5 rounded-xl border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <div className="flex items-center gap-3 text-sm">
            <Clock className="size-5 text-primary" aria-hidden="true" />
            <div>
              <p className="text-muted-foreground">Processing time</p>
              <p className="font-medium">{category.processingTime}</p>
            </div>
          </div>
          <RequestButton categoryId={category._id} />
        </aside>
      </div>
    </main>
  );
}