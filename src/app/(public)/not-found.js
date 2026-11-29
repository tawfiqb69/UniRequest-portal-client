import Link from "next/link";
import StatusPage from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Page not found | UniRequest" };

// No Navbar or Footer here: the public layout already adds them
export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="The page you are looking for does not exist, or it is no longer available."
    >
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Back to Home
      </Link>
      <Link
        href="/categories"
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Browse Categories
      </Link>
    </StatusPage>
  );
}