import { auth } from "@/lib/auth";
import { resetMongoClient, isMongoClosed } from "@/lib/db";
import { toNextJsHandler } from "better-auth/next-js";

const handlers = toNextJsHandler(auth);

// If the Mongo connection was dead, drop it and run the request once more.
// A request body can only be read once, so we keep a copy for the retry.
const withRetry = (handler) => async (request) => {
  const backup = request.clone();
  try {
    const response = await handler(request);
    // Better Auth may return a 500 response instead of throwing
    if (response.status < 500) return response;
    resetMongoClient();
    return handler(backup);
  } catch (err) {
    if (!isMongoClosed(err)) throw err;
    resetMongoClient();
    return handler(backup);
  }
};

// All /api/auth/* requests are handled by Better Auth
export const GET = withRetry(handlers.GET);
export const POST = withRetry(handlers.POST);