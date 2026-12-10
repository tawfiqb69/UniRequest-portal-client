import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import RequestStack from "@/components/home/request-stack";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft aurora glow shapes (decoration only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 size-96 rounded-full bg-brand-magenta/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 top-10 size-64 rounded-full bg-brand-cyan/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold/40" />
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold/40" />
            </span>
            Digital university requests
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Submit University Requests Online.{" "}
            <span className="text-brand-gradient">Track</span> Every Step.
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Choose a category, upload your documents and follow your request
            from submission to the final decision, with a clear status and a
            written remark from the reviewer.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/categories" className={buttonVariants({ size: "lg" })}>
              Browse Categories
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#how-it-works"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              How it works
            </Link>
          </div>
        </div>

        <div className="reveal">
          <RequestStack />
        </div>
      </div>
    </section>
  );
}
