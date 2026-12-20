const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const isFormData = init?.body instanceof FormData;
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: isFormData
      ? init?.headers
      : {
          'Content-Type': 'application/json',
          ...(init?.headers || {}),
        },
    ...init,
  });

  const json = await res.json().catch(() => ({ success: false, message: 'Invalid server response' }));
  if (!res.ok || json.success === false) {
    throw Object.assign(new Error(json.message || `Request failed (${res.status})`), { status: res.status });
  }
  return json as T;
}
