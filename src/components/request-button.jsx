"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { ROLES } from "@/lib/constants";
import { Button, buttonVariants } from "@/components/ui/button";

export default function RequestButton({ categoryId }) {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;

  // Still checking who is logged in
  if (isPending) {
    return (
      <Button className="w-full" disabled>
        Loading...
      </Button>
    );
  }

  // Logged out: go to sign in, then come back to this page
  if (!user) {
    const redirect = encodeURIComponent(`/categories/${categoryId}`);
    return (
      <Link
        href={`/sign-in?redirect=${redirect}`}
        className={`${buttonVariants()} w-full`}
      >
        Submit Request
      </Link>
    );
  }

  // Student: open the request form with this category selected
  if (user.role === ROLES.STUDENT) {
    return (
      <Link
        href={`/dashboard/student/new-request?category=${categoryId}`}
        className={`${buttonVariants()} w-full`}
      >
        Submit Request
      </Link>
    );
  }

  // Reviewer or admin: disabled with a notice
  return (
    <div className="space-y-2">
      <Button className="w-full" disabled>
        Submit Request
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Only students can submit a request.
      </p>
    </div>
  );
}