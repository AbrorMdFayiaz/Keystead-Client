const API = process.env.NEXT_PUBLIC_API_URL;

// Returns the fallback instead of crashing the page if the server is down
export async function getJSON(path, fallback) {
  try {
    const res = await fetch(API + path, { cache: "no-store" });
    return res.ok ? await res.json() : fallback;
  } catch {
    return fallback;
  }
}
