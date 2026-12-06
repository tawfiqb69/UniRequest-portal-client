"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { ROLES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/confirm-dialog";
import EmptyState from "@/components/empty-state";

const ROLE_LABELS = {
  [ROLES.STUDENT]: "Student",
  [ROLES.REVIEWER]: "Reviewer",
  [ROLES.ADMIN]: "Admin",
};

// Small round photo, or the first letter of the name when there is no photo
function UserAvatar({ user }) {
  if (user.image) {
    return (
      <Image
        src={user.image}
        alt={`${user.name} profile photo`}
        width={36}
        height={36}
        unoptimized
        className="size-9 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
    >
      {user.name?.charAt(0).toUpperCase() || "?"}
    </span>
  );
}

export default function AdminUsersPage() {
  const { data: session } = authClient.useSession();
  const myEmail = session?.user?.email;

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0); // change it to reload the list

  const [pending, setPending] = useState(null); // { user, role } waiting for confirmation
  const [saving, setSaving] = useState(false);

  // Load all users from the admin API
  useEffect(() => {
    let ignore = false;

    apiFetch("/api/admin/users")
      .then((res) => {
        if (ignore) return;
        setUsers(res.data);
        setLoadError("");
      })
      .catch((error) => {
        if (!ignore) setLoadError(error.message || "Could not load users");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = () => setReloadKey((key) => key + 1);

  // Save the new role after the admin confirms. The server is the real protection.
  const handleConfirm = async () => {
    setSaving(true);
    try {
      await apiFetch(`/api/admin/users/${pending.user._id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: pending.role }),
      });
      toast.success("Role updated");
    } catch (error) {
      toast.error(error.message || "Could not change the role");
    } finally {
      setSaving(false);
      setPending(null);
      reload();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Manage Users</h1>
        <p className="text-sm text-muted-foreground">
          See every user and change their role. You cannot change your own role.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-14 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : loadError ? (
        <EmptyState title="Could not load users" description={loadError}>
          <Button variant="outline" onClick={() => location.reload()}>
            Try again
          </Button>
        </EmptyState>
      ) : users.length === 0 ? (
        <EmptyState
          title="No users yet"
          description="Users will appear here after they sign up."
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isMe = user.email === myEmail;
                return (
                  <tr key={user._id} className="border-b last:border-b-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar user={user} />
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {user.name}
                            {isMe && (
                              <span className="ml-2 text-xs font-normal text-muted-foreground">
                                (You)
                              </span>
                            )}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{user.department || "-"}</td>
                    <td className="px-4 py-3">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Role of ${user.name}`}
                        value={user.role}
                        disabled={isMe || saving}
                        onChange={(event) =>
                          setPending({ user, role: event.target.value })
                        }
                        className="h-9 rounded-lg border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {Object.values(ROLES).map((role) => (
                          <option key={role} value={role}>
                            {ROLE_LABELS[role]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pending)}
        onOpenChange={(isOpen) => {
          if (!isOpen && !saving) setPending(null);
        }}
        title="Change this user's role?"
        description={`${pending?.user.name ?? ""} will change from ${
          ROLE_LABELS[pending?.user.role] ?? ""
        } to ${ROLE_LABELS[pending?.role] ?? ""}. Their dashboard and permissions change at once.`}
        confirmLabel="Change role"
        loading={saving}
        onConfirm={handleConfirm}
      />
    </div>
  );
}