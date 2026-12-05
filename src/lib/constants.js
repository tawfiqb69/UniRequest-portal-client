// All roles used in the project. Never type these words by hand elsewhere.
export const ROLES = {
  STUDENT: "student",
  REVIEWER: "reviewer",
  ADMIN: "admin",
};

// Roles a person is allowed to choose when signing up (admin is never allowed)
export const SIGNUP_ROLES = [ROLES.STUDENT, ROLES.REVIEWER];

// Each role has its own dashboard route
export const getDashboardPath = (role) => `/dashboard/${role}`;

// The one database name for the client (must match the server's DB_NAME)
export const DB_NAME = "unirequest-portal";

// Profile photo rules (the server checks again)
export const PHOTO_MAX_SIZE = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png"];

// Request form rules (same numbers as the server; the server is the real check)
export const REQUEST_RULES = {
  TITLE_MIN: 5,
  TITLE_MAX: 150,
  DESCRIPTION_MIN: 20,
  DESCRIPTION_MAX: 2000,
  MAX_FILES: 3,
  MAX_FILE_SIZE: 5 * 1024 * 1024,
  FILE_TYPES: ["application/pdf", "image/jpeg", "image/png"],
};

// Status names shown to users (the saved value is the key)
export const REQUEST_STATUS_LABELS = {
  submitted: "Submitted",
  "under-review": "Under Review",
  approved: "Approved",
  rejected: "Rejected",
};

// Sort choices for request lists (same names the server accepts)
export const REQUEST_SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "needed-by", label: "Needed-by date" },
];

// Request status values (same names as the server).
export const REQUEST_STATUS = {
  SUBMITTED: "submitted",
  UNDER_REVIEW: "under-review",
  APPROVED: "approved",
  REJECTED: "rejected",
};

// Minimum length of the reviewer remark (same rule as the server).
export const REMARK_MIN_LENGTH = 10;