"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardCheck,
  FilePlus,
  FileText,
  History,
  Inbox,
  LayoutDashboard,
  Tags,
  UserRound,
  Users,
  X,
} from "lucide-react";
import Logo from "@/components/logo";
import { ROLES } from "@/lib/constants";

// The menu of each role. `exact` = active only on that exact page.
// `match` = extra paths that also count as this item (for example the details pages).
const NAV_ITEMS = {
  [ROLES.STUDENT]: [
    { label: "Overview", href: "/dashboard/student", icon: LayoutDashboard, exact: true },
    { label: "New Request", href: "/dashboard/student/new-request", icon: FilePlus },
    { label: "My Requests", href: "/dashboard/student/requests", icon: FileText },
  ],
  [ROLES.REVIEWER]: [
    { label: "Overview", href: "/dashboard/reviewer", icon: LayoutDashboard, exact: true },
    {
      label: "Review Queue",
      href: "/dashboard/reviewer/queue",
      icon: Inbox,
      match: ["/dashboard/reviewer/queue", "/dashboard/reviewer/requests"],
    },
    { label: "My Reviewed Requests", href: "/dashboard/reviewer/history", icon: History },
  ],
  [ROLES.ADMIN]: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard, exact: true },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Categories", href: "/dashboard/admin/categories", icon: Tags },
    { label: "All Requests", href: "/dashboard/admin/requests", icon: ClipboardCheck },
  ],
};

// Every role also has the profile page
const PROFILE_ITEM = { label: "Update Profile", href: "/dashboard/profile", icon: UserRound, exact: true };

const isActive = (pathname, item) => {
  if (item.exact) return pathname === item.href;
  const paths = item.match || [item.href];
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
};

function NavLink({ item, pathname, onNavigate }) {
  const active = isActive(pathname, item);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring ${
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
      }`}
    >
      <Icon className={`size-5 shrink-0 ${active ? "text-sidebar-primary" : ""}`} aria-hidden="true" />
      {item.label}
    </Link>
  );
}

// Dark navy sidebar. On small screens it is a drawer (open / onClose); on large screens it is always visible.
export default function Sidebar({ role, open, onClose }) {
  const pathname = usePathname();
  const items = NAV_ITEMS[role] || [];

  return (
    <aside
      id="dashboard-sidebar"
      aria-label="Dashboard menu"
      className={`${
        open ? "flex" : "hidden"
      } fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:z-auto lg:flex lg:h-screen lg:shrink-0`}
    >
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Logo onDark />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-2 text-sidebar-foreground/70 outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring lg:hidden"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} onNavigate={onClose} />
        ))}

        <div className="my-3 h-px bg-sidebar-border" />

        <NavLink item={PROFILE_ITEM} pathname={pathname} onNavigate={onClose} />
      </nav>
    </aside>
  );
}