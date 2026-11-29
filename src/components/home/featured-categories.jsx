import Link from "next/link";
import CategoryCard from "@/components/category-card";
import EmptyState from "@/components/empty-state";
import SectionHeading from "@/components/home/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { serverFetch } from "@/lib/server-fetch";

export default async function FeaturedCategories() {
  // Same public API as the Categories page, but only the 6 latest
  const result = await serverFetch("/api/categories?limit=6");
  const categories = result.ok ? result.data : null;

  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="Featured Request Categories"
          subtitle="Pick the category that matches your need and see exactly which documents to prepare."
        />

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
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <CategoryCard key={category._id} category={category} />
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link
                  href="/categories"
                  className={buttonVariants({ variant: "outline" })}
                >
                  View all categories
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}