import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import MyRequestsView from "./my-requests-view";

export const metadata = { title: "My Requests | UniRequest" };

export default function MyRequestsPage() {
  return (
    <div>
      <PageHeader
        title="My Requests"
        description="Search, filter and track all your requests."
        action={
          <Link href="/dashboard/student/new-request" className={buttonVariants()}>
            New Request
          </Link>
        }
      />
      {/* useSearchParams needs a Suspense boundary for the production build */}
      <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}>
        <MyRequestsView />
      </Suspense>
    </div>
  );
}