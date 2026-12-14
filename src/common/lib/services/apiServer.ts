import "server-only";
import { api, type ApiOptions } from "./apiClient";
import { getAccessToken } from "./authToken";

async function withServerAuth(options: ApiOptions = {}): Promise<ApiOptions> {
  if (!options.auth) return options;

  const token = await getAccessToken();
  if (!token) return options;

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  return { ...options, headers };
}

export const serverApi = {
  get: async <T>(url: string, options?: ApiOptions) =>
    api.get<T>(url, await withServerAuth(options)),

  post: async <T>(url: string, data?: unknown, options?: ApiOptions) =>
    api.post<T>(url, data, await withServerAuth(options)),

  put: async <T>(url: string, data?: unknown, options?: ApiOptions) =>
    api.put<T>(url, data, await withServerAuth(options)),

  patch: async <T>(url: string, data?: unknown, options?: ApiOptions) =>
    api.patch<T>(url, data, await withServerAuth(options)),

  delete: async <T>(url: string, options?: ApiOptions) =>
    api.delete<T>(url, await withServerAuth(options)),
};
