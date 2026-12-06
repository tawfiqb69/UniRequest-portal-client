"use client";

import { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

// The frame of every dashboard page: sidebar + top bar + full-width content.
export default function DashboardShell({ role, children }) {
  // Only used on small screens, where the sidebar is a drawer
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape closes the drawer (only while it is open)
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar role={role} open={menuOpen} onClose={closeMenu} />

      {/* Dark layer behind the drawer; a click on it closes the drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
