"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";

// Wraps public pages with the Navbar and the Footer.
// Sign-in and sign-up have their own full-screen design (AuthShell).
export default function SiteShell({ footer, children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  if (isAuthPage) return children;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      {footer}
    </div>
  );
}