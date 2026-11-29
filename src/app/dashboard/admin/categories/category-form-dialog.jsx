"use client";

import { useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const textareaClass =
  "flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

// Turns the textarea (one document per line) into a clean list
const docsFromText = (text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

// Same rules as the server (the server still checks again)
const validate = (values) => {
  const errors = {};
  const name = values.name.trim();
  const description = values.description.trim();
  const icon = values.icon.trim();
  const processingTime = values.processingTime.trim();
  const docs = docsFromText(values.docsText);

  if (name.length < 2 || name.length > 80) {
    errors.name = "Name must be 2-80 characters";
  }
  if (description.length < 10 || description.length > 500) {
    errors.description = "Description must be 10-500 characters";
  }
  if (icon.length < 1 || icon.length > 200) {
    errors.icon = "Icon is required (max 200 characters)";
  }
  if (processingTime.length < 1 || processingTime.length > 50) {
    errors.processingTime = "Processing time is required (max 50 characters)";
  }
  if (docs.length > 10) {
    errors.docsText = "Maximum 10 required documents";
  } else if (docs.some((doc) => doc.length > 100)) {
    errors.docsText = "Each document must be 100 characters or less";
  }
  return errors;
};

// category = null  -> Add mode
// category = {...} -> Edit mode (form is pre-filled)
export default function CategoryFormDialog({ category, onClose, onSaved }) {
  const isEdit = Boolean(category);

  const [values, setValues] = useState({
    name: category?.name ?? "",
    description: category?.description ?? "",
    icon: category?.icon ?? "",
    processingTime: category?.processingTime ?? "",
    docsText: (category?.requiredDocuments ?? []).join("\n"),
    isActive: category?.isActive ?? true,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const setField = (field, value) =>
    setValues((previous) => ({ ...previous, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setSaving(true);
    try {
      const body = {
        name: values.name.trim(),
        description: values.description.trim(),
        icon: values.icon.trim(),
        processingTime: values.processingTime.trim(),
        requiredDocuments: docsFromText(values.docsText),
        isActive: values.isActive,
      };

      await apiFetch(
        isEdit
          ? `/api/admin/categories/${category._id}`
          : "/api/admin/categories",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );

      toast.success(isEdit ? "Category updated" : "Category created");
      onSaved();
    } catch (error) {
      toast.error(error.message || "Could not save the category");
      setSaving(false);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen && !saving) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit category" : "Add category"}</DialogTitle>
          <DialogDescription>
            Students will see this on the public Categories page when it is
            active.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              rows={3}
              className={textareaClass}
              value={values.description}
              onChange={(e) => setField("description", e.target.value)}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="icon">Icon (name or image link)</Label>
              <Input
                id="icon"
                placeholder="e.g. FileText"
                value={values.icon}
                onChange={(e) => setField("icon", e.target.value)}
              />
              {errors.icon && (
                <p className="text-sm text-destructive">{errors.icon}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="processingTime">Processing time</Label>
              <Input
                id="processingTime"
                placeholder="e.g. 3-5 working days"
                value={values.processingTime}
                onChange={(e) => setField("processingTime", e.target.value)}
              />
              {errors.processingTime && (
                <p className="text-sm text-destructive">
                  {errors.processingTime}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="docsText">
              Required documents (one per line, optional)
            </Label>
            <textarea
              id="docsText"
              rows={3}
              className={textareaClass}
              placeholder={"Latest transcript\nDraft CV"}
              value={values.docsText}
              onChange={(e) => setField("docsText", e.target.value)}
            />
            {errors.docsText && (
              <p className="text-sm text-destructive">{errors.docsText}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              id="isActive"
              type="checkbox"
              className="size-4 accent-primary"
              checked={values.isActive}
              onChange={(e) => setField("isActive", e.target.checked)}
            />
            <Label htmlFor="isActive">Active (visible to students)</Label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : isEdit ? "Save changes" : "Add category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}