import { Activity, FileText, MessageSquare, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/home/section-heading";

const POINTS = [
  {
    icon: FileText,
    title: "Paperless process",
    text: "No more printed forms, email chains or chat messages. Everything happens in one place.",
    wide: true,
  },
  {
    icon: Activity,
    title: "Real-time status tracking",
    text: "See at once if your request is submitted, under review, approved or rejected.",
    wide: false,
  },
  {
    icon: MessageSquare,
    title: "Transparent reviewer remarks",
    text: "Every decision comes with a written remark, so you always know why.",
    wide: false,
  },
  {
    icon: ShieldCheck,
    title: "Secure documents",
    text: "Your files are visible only to you, the reviewers and the administration.",
    wide: true,
  },
];

export default function WhyUse() {
  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="Why Use the Portal"
          subtitle="Built so students always know where their request stands."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3">
          {POINTS.map((point) => (
            <div
              key={point.title}
              className={`flex h-full flex-col rounded-xl border bg-card p-8 shadow-card ${
                point.wide ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <point.icon className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{point.title}</h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}