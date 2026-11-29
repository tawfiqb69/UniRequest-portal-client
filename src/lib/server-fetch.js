// Fetch from the Express server on the SERVER side (public pages).
// cache: "no-store" -> always fresh data (no old cached categories).
// It never throws: network problems return status 0.
export const serverFetch = async (path) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      cache: "no-store",
    });
    const json = await response.json().catch(() => null);

    return {
      ok: response.ok,
      status: response.status,
      data: json?.data ?? null,
      message: json?.message ?? "",
    };
  } catch {
    return { ok: false, status: 0, data: null, message: "Server not reachable" };
  }
};