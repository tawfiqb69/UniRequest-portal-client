"use client";

import { useRef } from "react";
import { FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REQUEST_RULES } from "@/lib/constants";

const formatSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;

// Nice client-side checks. The server checks again (this is only for friendly errors).
// Returns an error message, or "" if all files are fine.
export const checkFiles = (files) => {
  if (files.length > REQUEST_RULES.MAX_FILES) {
    return `You can attach up to ${REQUEST_RULES.MAX_FILES} files`;
  }
  for (const file of files) {
    if (!REQUEST_RULES.FILE_TYPES.includes(file.type)) {
      return `"${file.name}" is not allowed. Only PDF, JPG and PNG files are accepted`;
    }
    if (file.size > REQUEST_RULES.MAX_FILE_SIZE) {
      return `"${file.name}" is bigger than 5 MB`;
    }
  }
  return "";
};

export default function FilePicker({ files, onChange, error, disabled }) {
  const inputRef = useRef(null);

  // Add newly chosen files to the ones already chosen
  const handleChoose = (event) => {
    const chosen = Array.from(event.target.files || []);
    onChange([...files, ...chosen]);
    event.target.value = ""; // lets the user choose the same file again
  };

  const handleRemove = (index) => onChange(files.filter((_, i) => i !== index));

  return (
    <div>
      <input
        ref={inputRef}
        id="documents"
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        onChange={handleChoose}
        disabled={disabled}
        className="sr-only"
        aria-describedby="documents-help"
      />

      <Button
        type="button"
        variant="outline"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
      >
        Choose files
      </Button>
      <p id="documents-help" className="mt-2 text-xs text-muted-foreground">
        Up to {REQUEST_RULES.MAX_FILES} files. PDF, JPG or PNG, 5 MB each.
      </p>

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2 text-sm"
            >
              <span className="flex min-w-0 items-center gap-2">
                <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">{file.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{formatSize(file.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => handleRemove(index)}
                disabled={disabled}
                aria-label={`Remove ${file.name}`}
                className="rounded p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}