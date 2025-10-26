export async function httpFetch<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(input, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const data = await res.json();
      msg = (data?.message as string) || msg;
    } catch {}
    throw new Error(msg);
  }
  // some endpoints may return empty
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
