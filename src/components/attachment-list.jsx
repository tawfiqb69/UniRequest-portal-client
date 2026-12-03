import { ExternalLink, FileText, ImageIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const formatSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;

const typeLabel = (type) => (type === "application/pdf" ? "PDF" : type === "image/png" ? "PNG" : "JPG");

// List of supporting documents. Each one opens in a new tab.
export default function AttachmentList({ attachments = [] }) {
  if (attachments.length === 0) {
    return <p className="text-sm text-muted-foreground">No documents were attached.</p>;
  }

  return (
    <ul className="space-y-2">
      {attachments.map((file, index) => {
        const Icon = file.fileType === "application/pdf" ? FileText : ImageIcon;
        return (
          <li
            key={`${file.fileUrl}-${index}`}
            className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2 text-sm"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate" title={file.fileName}>{file.fileName}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {typeLabel(file.fileType)} · {formatSize(file.fileSize)}
              </span>
            </span>
            <a
              href={file.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
              aria-label={`Open ${file.fileName} in a new tab`}
            >
              Open
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}