import CategoryCard from "@/components/category-card";
import EmptyState from "@/components/empty-state";
import { serverFetch } from "@/lib/server-fetch";

export const metadata = { title: "Browse Categories | UniRequest" };

export default async function CategoriesPage() {
  // Server component: data is loaded on the server before the page is sent
  const result = await serverFetch("/api/categories");
  const categories = result.ok ? result.data : null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Browse Request Categories
        </h1>
        <p className="mt-3 text-muted-foreground">
          Choose the category that matches your request, check the required
          documents, and submit it online.
        </p>
      </div>

      <div className="mt-10">
        {categories === null ? (
          <EmptyState
            title="Could not load categories"
            description="Something went wrong while loading the categories. Please try again in a moment."
          />
        ) : categories.length === 0 ? (
          <EmptyState
            title="No categories available yet"
            description="Request categories will appear here as soon as the administration adds them."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ">
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}