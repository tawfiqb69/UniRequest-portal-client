"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FilePicker, { checkFiles } from "@/components/file-picker";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api"; // CHANGE IF NEEDED: use the same import as the profile page
import { REQUEST_RULES } from "@/lib/constants";

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";

// Today as YYYY-MM-DD (local), used as the minimum for the date input
const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

// Wrapper: waits for the session, then shows the form
export default function RequestForm({ initialCategoryId }) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session?.user) {
    return <div className="h-96 animate-pulse rounded-xl bg-muted" aria-label="Loading form" />;
  }

  return <RequestFormInner user={session.user} initialCategoryId={initialCategoryId} />;
}

function RequestFormInner({ user, initialCategoryId }) {
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [categoryId, setCategoryId] = useState(initialCategoryId || "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [neededBy, setNeededBy] = useState("");
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Load the active categories once
  useEffect(() => {
    let ignore = false;

    apiFetch("/api/categories")
      .then((res) => {
        if (!ignore) setCategories(res.data || []);
      })
      .catch(() => {
        if (!ignore) setLoadError("Could not load categories. Please refresh the page.");
      })
      .finally(() => {
        if (!ignore) setLoadingCategories(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const selectedCategory = categories.find((item) => item._id === categoryId);
  const requiredDocuments = selectedCategory?.requiredDocuments || [];
  const hasStudentId = Boolean(user.universityId);

  // Check every field. Returns an object of messages (empty = all good).
  const validate = () => {
    const found = {};

    if (!selectedCategory) found.category = "Please choose a category";

    const cleanTitle = title.trim();
    if (cleanTitle.length < REQUEST_RULES.TITLE_MIN || cleanTitle.length > REQUEST_RULES.TITLE_MAX) {
      found.title = `Title must be ${REQUEST_RULES.TITLE_MIN} to ${REQUEST_RULES.TITLE_MAX} characters`;
    }

    const cleanDescription = description.trim();
    if (cleanDescription.length < REQUEST_RULES.DESCRIPTION_MIN) {
      found.description = `Description must be at least ${REQUEST_RULES.DESCRIPTION_MIN} characters`;
    } else if (cleanDescription.length > REQUEST_RULES.DESCRIPTION_MAX) {
      found.description = `Description must be ${REQUEST_RULES.DESCRIPTION_MAX} characters or less`;
    }

    if (neededBy && neededBy < getToday()) {
      found.neededBy = "Needed-by date must be today or a future date";
    }

    const fileError = checkFiles(files);
    if (fileError) {
      found.files = fileError;
    } else if (selectedCategory && requiredDocuments.length > 0 && files.length === 0) {
      found.files = "This category needs supporting documents. Please choose at least one file";
    }

    return found;
  };

  const handleFilesChange = (nextFiles) => {
    setFiles(nextFiles);
    setErrors((old) => ({ ...old, files: checkFiles(nextFiles) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);

    try {
      // Step 1: upload files (if any). If this fails, we stop and save nothing.
      let attachments = [];
      if (files.length > 0) {
        const formData = new FormData();
        files.forEach((file) => formData.append("files", file));

        const uploadResult = await apiFetch("/api/uploads", { method: "POST", body: formData });
        attachments = uploadResult.data || [];
        toast.success("Files uploaded");
      }

      // Step 2: create the request with the returned links
      const result = await apiFetch("/api/requests", {
        method: "POST",
        body: JSON.stringify({
          categoryId,
          title: title.trim(),
          description: description.trim(),
          neededBy: neededBy || undefined,
          attachments,
        }),
      });

      toast.success(`Request ${result.data.requestNo} submitted`, {
        action: {
          label: "My Requests",
          onClick: () => router.push("/dashboard/student/requests"),
        },
      });

      // Clear the form for the next request
      setTitle("");
      setDescription("");
      setNeededBy("");
      setFiles([]);
      setErrors({});
    } catch (error) {
      // apiFetch turns server errors into JS errors with the server message
      toast.error(error.message || "Could not submit the request");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadError) {
    return <p className="text-sm text-destructive">{loadError}</p>;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-3xl space-y-6 rounded-xl border bg-card p-6 shadow-card sm:p-8">
      {!hasStudentId && (
        <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Your Student ID is missing. Please{" "}
          <Link href="/dashboard/profile" className="font-medium text-primary underline underline-offset-4">
            add it in Update Profile
          </Link>{" "}
          before submitting a request.
        </div>
      )}

      {/* Category */}
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <select
          id="category"
          value={selectedCategory ? categoryId : ""}
          onChange={(event) => setCategoryId(event.target.value)}
          disabled={loadingCategories || submitting}
          aria-invalid={Boolean(errors.category)}
          className={fieldClass}
        >
          <option value="">{loadingCategories ? "Loading categories..." : "Choose a category"}</option>
          {categories.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
        {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}

        {selectedCategory && (
          <div className="rounded-lg bg-muted p-3 text-sm">
            <p className="font-medium">Processing time: {selectedCategory.processingTime}</p>
            {requiredDocuments.length > 0 ? (
              <>
                <p className="mt-2 font-medium">Required documents</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
                  {requiredDocuments.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-1 text-muted-foreground">No documents are required for this category.</p>
            )}
          </div>
        )}
      </div>

      {/* Read-only student details */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={user.name || ""} readOnly />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" value={user.email || ""} readOnly />
        </div>
        <div className="space-y-2">
          <Label htmlFor="studentId">Student ID</Label>
          <Input id="studentId" value={user.universityId || ""} placeholder="Not set" readOnly />
        </div>
      </div>

      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Request title</Label>
        <Input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Recommendation letter for MSc application"
          maxLength={REQUEST_RULES.TITLE_MAX}
          disabled={submitting}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Explain what you need and why (at least 20 characters)"
          maxLength={REQUEST_RULES.DESCRIPTION_MAX}
          disabled={submitting}
          aria-invalid={Boolean(errors.description)}
          className={fieldClass}
        />
        <p className="text-xs text-muted-foreground">
          {description.trim().length} / {REQUEST_RULES.DESCRIPTION_MAX}
        </p>
        {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
      </div>

      {/* Needed by */}
      <div className="space-y-2">
        <Label htmlFor="neededBy">Needed by (optional)</Label>
        <Input
          id="neededBy"
          type="date"
          min={getToday()}
          value={neededBy}
          onChange={(event) => setNeededBy(event.target.value)}
          disabled={submitting}
          aria-invalid={Boolean(errors.neededBy)}
          className="sm:max-w-xs"
        />
        {errors.neededBy && <p className="text-sm text-destructive">{errors.neededBy}</p>}
      </div>

      {/* Documents */}
      <div className="space-y-2">
        <Label htmlFor="documents">Supporting documents</Label>
        <FilePicker files={files} onChange={handleFilesChange} error={errors.files} disabled={submitting} />
      </div>

      <Button type="submit" size="lg" disabled={submitting || !hasStudentId}>
        {submitting ? "Submitting..." : "Submit Request"}
      </Button>
    </form>
  );
}