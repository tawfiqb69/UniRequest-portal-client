import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";

// Shared layout of the sign-in and sign-up pages:
// full aurora background, brand message + request stack on the left, form card on the right
const AuthShell = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-gradient">
      {/* Slight dark layer so white text stays easy to read */}
      <div className="absolute inset-0 bg-[#14142b]/15" />

      {/* Soft aurora glows */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-cyan/25 blur-3xl" />
      <div className="absolute right-1/3 top-1/4 h-72 w-72 rounded-full bg-brand-magenta/30 blur-3xl" />
      <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4">
        <header className="flex items-center justify-between py-5">
          <Logo onDark />
          <ThemeToggle />
        </header>

        <div className="grid flex-1 items-center gap-12 pb-12 lg:grid-cols-2">
          {/* Left: message + request stack (large screens only) */}
          <section className="hidden space-y-10 text-white lg:block">
            <div className="space-y-4">
              <div className="h-0.5 w-12 bg-brand-gold" />
              <h2 className="text-4xl font-bold tracking-tight">Submit requests. Track every step.</h2>
              <p className="max-w-md text-lg text-white/90">
                One place for your documents, decisions and reviewer remarks.
              </p>
            </div>

            {/* Request stack: three offset document cards */}
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-2xl bg-white/15" />
              <div className="absolute inset-0 translate-x-2 translate-y-2 -rotate-2 rounded-2xl bg-white/25" />
              <div className="relative space-y-4 rounded-2xl bg-card p-6 text-card-foreground shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold tabular-nums text-muted-foreground">URP-2026-0001</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-under-review-border bg-under-review px-2.5 py-0.5 text-xs font-medium text-under-review-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    Under Review
                  </span>
                </div>
                <p className="text-lg font-semibold">Recommendation letter for MSc application</p>
                {/* Mini tracking line */}
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="h-0.5 flex-1 bg-primary" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="h-0.5 flex-1 bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Submitted</span>
                  <span>Review</span>
                  <span>Decision</span>
                </div>
              </div>
            </div>
          </section>

          {/* Right: the form card */}
          <main className="reveal mx-auto w-full max-w-md rounded-2xl border bg-card p-6 text-card-foreground shadow-card sm:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AuthShell;