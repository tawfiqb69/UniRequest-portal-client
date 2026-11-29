"use client";

import Link from "next/link";
import StatusPage from "@/components/status-page";
import { Button, buttonVariants } from "@/components/ui/button";

// Friendly error screen. It never shows the raw error text to the user.
export default function ErrorView({ reset }) {
  return (
    <StatusPage
      title="Something went wrong"
      description="An unexpected problem happened. You can try again, or go back to the home page."
    >
      <Button size="lg" onClick={reset}>
        Try again
      </Button>
      <Link
        href="/"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Back to Home
      </Link>
    </StatusPage>
  );
}