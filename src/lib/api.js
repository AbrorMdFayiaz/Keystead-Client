import { authClient } from "./auth-client";

// For client components: sends the JWT to Express
export async function api(path, options = {}) {
  const { data } = await authClient.token();
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(data?.token && { Authorization: `Bearer ${data.token}` }),
    },
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.message);
  return body;
}
