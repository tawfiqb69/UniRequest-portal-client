import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/home/section-heading";

const FAQS = [
  {
    question: "Who can submit a request?",
    answer:
      "Only students can submit requests. Reviewers and administrators can see and manage requests, but they cannot submit them.",
  },
  {
    question: "Which documents can I upload?",
    answer:
      "You can attach up to 3 files per request. Each file must be a PDF, JPG or PNG and up to 5 MB. Each category lists the documents it needs.",
  },
  {
    question: "How do I know what happened to my request?",
    answer:
      "Open your dashboard. Every request shows its current status and a full history with the reviewer's remark.",
  },
  {
    question: "Will I know why a request was rejected?",
    answer:
      "Yes. A reviewer must write a remark of at least 10 characters for every approval and every rejection.",
  },
  {
    question: "Can I send the same request twice?",
    answer:
      "Not while the first one is still active. You cannot have two submitted or under-review requests with the same category and title.",
  },
];

export default function Faq() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Quick answers before you start."
        />

        <div className="mt-10 space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border bg-card px-5 py-4 shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}