"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/confirm-dialog";
import EmptyState from "@/components/empty-state";
import CategoryFormDialog from "./category-form-dialog";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0); // change it to reload the list

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = add mode
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState("");

  // Load ALL categories (active and inactive) from the admin API
  useEffect(() => {
    let ignore = false;

    apiFetch("/api/admin/categories")
      .then((res) => {
        if (ignore) return;
        setCategories(res.data);
        setLoadError("");
      })
      .catch((error) => {
        if (!ignore) setLoadError(error.message || "Could not load categories");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = () => setReloadKey((key) => key + 1);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (category) => {
    setEditing(category);
    setFormOpen(true);
  };

  const handleSaved = () => {
    setFormOpen(false);
    reload();
  };

  // Turn a category on or off (PATCH isActive)
  const handleToggle = async (category) => {
    setTogglingId(category._id);
    try {
      await apiFetch(`/api/admin/categories/${category._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !category.isActive }),
      });
      toast.success(
        category.isActive ? "Category deactivated" : "Category activated"
      );
      reload();
    } catch (error) {
      toast.error(error.message || "Could not change the status");
    } finally {
      setTogglingId("");
    }
  };

  // Delete after the admin confirms. The server refuses (409) if requests exist.
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/api/admin/categories/${deleteTarget._id}`, {
        method: "DELETE",
      });
      toast.success("Category deleted");
      setDeleteTarget(null);
      reload();
    } catch (error) {
      toast.error(error.message || "Could not delete the category");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Manage Categories</h1>
          <p className="text-sm text-muted-foreground">
            Add, edit, turn on or off, and delete request categories.
          </p>
        </div>
        <Button onClick={openAdd}>Add category</Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-14 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : loadError ? (
        <EmptyState title="Could not load categories" description={loadError}>
          <Button variant="outline" onClick={() => location.reload()}>
            Try again
          </Button>
        </EmptyState>
      ) : categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Create the first category so students can start submitting requests."
        >
          <Button onClick={openAdd}>Add category</Button>
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Icon</th>
                <th className="px-4 py-3 font-medium">Processing time</th>
                <th className="px-4 py-3 font-medium">Documents</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id} className="border-b last:border-b-0">
                  <td className="px-4 py-3">
                    <p className="font-medium">{category.name}</p>
                    <p className="line-clamp-1 max-w-xs text-xs text-muted-foreground">
                      {category.description}
                    </p>
                  </td>
                  <td className="max-w-[120px] truncate px-4 py-3">
                    {category.icon}
                  </td>
                  <td className="px-4 py-3">{category.processingTime}</td>
                  <td className="px-4 py-3">
                    {category.requiredDocuments?.length ?? 0}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        category.isActive
                          ? "rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                          : "rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      }
                    >
                      {category.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEdit(category)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={togglingId === category._id}
                        onClick={() => handleToggle(category)}
                      >
                        {category.isActive ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeleteTarget(category)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Rendered only while open, so the form always starts fresh */}
      {formOpen && (
        <CategoryFormDialog
          category={editing}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(isOpen) => {
          if (!isOpen && !deleting) setDeleteTarget(null);
        }}
        title="Delete this category?"
        description={`"${deleteTarget?.name ?? ""}" will be removed permanently. A category that already has requests cannot be deleted; deactivate it instead.`}
        confirmLabel="Delete"
        destructive
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}