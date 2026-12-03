import Link from "next/link";
import {
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "@/components/home/section-heading";
import { buttonVariants } from "@/components/ui/button";



export const metadata = { title: "How It Works | UniRequest" };

// The journey of a request (matches the real status rules of the system)
const JOURNEY = [
  {
    title: "Submitted",
    who: "Student",
    text: "The student chooses a category, fills in the form and uploads the supporting documents. The request gets its own request number.",
    chips: [
      {
        label: "Submitted",
        chipClass:
          "bg-submitted text-submitted-foreground border-submitted-border",
        dotClass: "bg-submitted-foreground",
      },
    ],
  },
  {
    title: "Under Review",
    who: "Reviewer",
    text: "A reviewer opens the request from the queue and starts the review. From now on this reviewer owns the review and checks the details and documents.",
    chips: [
      {
        label: "Under Review",
        chipClass:
          "bg-under-review text-under-review-foreground border-under-review-border",
        dotClass: "bg-under-review-foreground",
      },
    ],
  },
  {
    title: "Final decision",
    who: "Reviewer",
    text: "The same reviewer approves or rejects the request and must write a remark of at least 10 characters. Once decided, the request can never be changed again.",
    chips: [
      {
        label: "Approved",
        chipClass: "bg-approved text-approved-foreground border-approved-border",
        dotClass: "bg-approved-foreground",
      },
      {
        label: "Rejected",
        chipClass: "bg-rejected text-rejected-foreground border-rejected-border",
        dotClass: "bg-rejected-foreground",
      },
    ],
  },
];

const ROLES = [
  {
    icon: GraduationCap,
    title: "Student",
    points: [
      "Browse request categories",
      "Submit requests with documents",
      "Search and filter your own requests",
      "Track the status and read reviewer remarks",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Reviewer (Staff)",
    points: [
      "See the review queue",
      "Start a review and check the documents",
      "Approve or reject with a written remark",
      "See your own review history",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Admin",
    points: [
      "Manage users and roles",
      "Manage request categories",
      "Monitor every request (read-only)",
      "See dashboard charts and statistics",
    ],
  },
];
export default function AboutPage() {

  return (
    <main>
      {/* Page title */}
      <section>
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-16 sm:px-6 lg:px-8 lg:pt-20">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              How UniRequest Works
            </h1>
            <p className="mt-3 text-muted-foreground">
              UniRequest is a digital portal where students submit university
              requests and staff review them, with a clear status and a written
              remark at every decision.
            </p>
          </div>
        </div>
      </section>

      {/* Problem and solution */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="h-full rounded-xl border bg-card p-8 shadow-card">
              <h2 className="text-xl font-semibold">The problem</h2>
              <p className="mt-3 text-muted-foreground">
                In many universities, students still send common requests on
                paper, by email or in chat messages. They do not know who is
                handling the request, whether it was even seen, or why it was
                rejected. Staff lose documents, cannot see what is still
                pending, and keep no record of past decisions.
              </p>
            </div>
            <div className="h-full rounded-xl border bg-card p-8 shadow-card">
              <h2 className="text-xl font-semibold">The solution</h2>
              <p className="mt-3 text-muted-foreground">
                Every request in UniRequest has a clear status, a complete
                history and a written remark from the reviewer. All supporting
                documents stay in one place, and everyone sees only what their
                role allows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey of a request */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            title="The Journey of a Request"
            subtitle="Every request moves forward one stage at a time."
          />

          <ol className="mt-12 border-l-2 border-border">
            {JOURNEY.map((step) => (
              <li key={step.title} className="relative pb-10 pl-8 last:pb-0">
                {/* Dot on the line, color = status color of this stage */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[9px] top-1.5 size-4 rounded-full ring-4 ring-background ${step.chips[0].dotClass}`}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  {step.chips.map((chip) => (
                    <span
                      key={chip.label}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${chip.chipClass}`}
                    >
                      <span className={`size-1.5 rounded-full ${chip.dotClass}`} />
                      {chip.label}
                    </span>
                  ))}
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  Done by: {step.who}
                </p>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Roles */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            title="Who Does What"
            subtitle="Three roles, each with its own dashboard."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ROLES.map((role) => (
              <div
                key={role.title}
                className="flex h-full flex-col rounded-xl border bg-card p-8 shadow-card"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <role.icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{role.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section>
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <div className="rounded-xl border bg-card p-10 text-center shadow-card">
            <h2 className="text-2xl font-semibold tracking-tight">
              Ready to submit your request?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
              Find your category, prepare the documents and start tracking.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/categories"
                className={buttonVariants({ size: "lg" })}
              >
                Browse Categories
              </Link>
              <Link
                href="/sign-up"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}