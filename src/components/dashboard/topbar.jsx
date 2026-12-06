"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Menu } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "@/components/theme-toggle";
import UserMenu from "@/components/user-menu";

const ROLE_LABELS = {
  student: "Student",
  reviewer: "Reviewer",
  admin: "Admin",
};

// Top bar: menu button (small screens), link to Home, theme toggle, avatar + name + role.
// useSession keeps the name and photo fresh after a profile update (no logout needed).
export default function Topbar({ onMenuClick }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.success("Signed out successfully");
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <header className="glass sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          aria-controls="dashboard-sidebar"
          className="rounded-lg p-2 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Home className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sr-only sm:hidden">Home</span>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        {isPending ? (
          <span className="size-9 animate-pulse rounded-full bg-muted" aria-label="Loading user" />
        ) : user ? (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="max-w-40 truncate text-sm font-medium leading-tight">{user.name}</p>
              <p className="text-xs text-muted-foreground">{ROLE_LABELS[user.role] ?? "Student"}</p>
            </div>
            <UserMenu user={user} onSignOut={handleSignOut} />
          </div>
        ) : null}
      </div>
    </header>
  );
}