import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { resetMongoClient, isMongoClosed } from "./db";
import { getDashboardPath } from "./constants";

// Get the logged-in session on the server (null if not logged in).
// If the Mongo connection was dead, use a fresh one and try once more.
export const getSession = async () => {
  const h = await headers();
  try {
    return await auth.api.getSession({ headers: h });
  } catch (err) {
    if (!isMongoClosed(err)) throw err;
    resetMongoClient();
    return auth.api.getSession({ headers: h });
  }
};

// Page needs a logged-in user. If not, go to the sign-in page.
export const requireSession = async () => {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  return session;
};

// Page needs one exact role. If the role is different, go to the user's own dashboard.
export const requireRole = async (role) => {
  const session = await requireSession();
  if (session.user.role !== role) {
    redirect(getDashboardPath(session.user.role));
  }
  return session;
};