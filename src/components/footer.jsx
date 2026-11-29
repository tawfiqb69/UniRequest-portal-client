import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/logo";
import { serverFetch } from "@/lib/server-fetch";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
];

// The NEW X logo (not the old Twitter bird)
function XLogo({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default async function Footer() {
  const result = await serverFetch("/api/categories?limit=4");
  const popular = result.ok ? result.data : [];

  const headingClass = "text-sm font-semibold";
  const linkClass =
    "text-sm text-muted-foreground transition-colors hover:text-foreground";

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Submit university requests online and track every step, from
              submission to the final decision.
            </p>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="UniRequest on X"
              className="inline-flex size-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:text-foreground"
            >
              <XLogo className="size-4" />
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h2 className={headingClass}>Quick links</h2>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular categories */}
          <div>
            <h2 className={headingClass}>Popular categories</h2>
            {popular.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Categories will appear here soon.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {popular.map((category) => (
                  <li key={category._id}>
                    <Link
                      href={`/categories/${category._id}`}
                      className={linkClass}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Contact (sample data) */}
          <div>
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                support@unirequest.example
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                +880 1700-000000
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Student Services Office, University Campus, Dhaka
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} UniRequest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}