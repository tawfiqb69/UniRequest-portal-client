import Link from "next/link";
import { Clock, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import CategoryIcon from "@/components/category-icon";

export default function CategoryCard({ category }) {
  const documentCount = category.requiredDocuments?.length ?? 0;

  return (
    <div className="flex h-full flex-col rounded-xl border bg-card p-6 shadow-card transition-shadow hover:shadow-lg">
      <CategoryIcon icon={category.icon} name={category.name} />

      <h3 className="mt-4 line-clamp-1 text-lg font-semibold">
        {category.name}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
        {category.description}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <Clock className="size-4 shrink-0" aria-hidden="true" />
          {category.processingTime}
        </li>
        <li className="flex items-center gap-2">
          <FileText className="size-4 shrink-0" aria-hidden="true" />
          {documentCount} required document{documentCount === 1 ? "" : "s"}
        </li>
      </ul>

      <div className="mt-auto pt-6">
        <Link
          href={`/categories/${category._id}`}
          className={`${buttonVariants()} w-full`}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
