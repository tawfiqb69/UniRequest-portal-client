import { BadgeCheck, ClipboardCheck, LayoutGrid, Upload } from "lucide-react";
import SectionHeading from "@/components/home/section-heading";

const STEPS = [
  {
    icon: LayoutGrid,
    title: "Choose a Category",
    text: "Browse the available request types and read what each one needs.",
  },
  {
    icon: Upload,
    title: "Submit Request & Documents",
    text: "Fill in the short form and upload your supporting files.",
  },
  {
    icon: ClipboardCheck,
    title: "Staff Reviews",
    text: "A reviewer opens your request and checks the details and documents.",
  },
  {
    icon: BadgeCheck,
    title: "Get Decision & Remarks",
    text: "See the decision and the written remark on your dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="How the Portal Works"
          subtitle="Four simple steps from your idea to a clear decision."
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative flex h-full flex-col rounded-xl border bg-card p-6 shadow-card"
            >
              <span className="absolute right-5 top-5 text-sm font-semibold text-muted-foreground">
                0{index + 1}
              </span>
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}