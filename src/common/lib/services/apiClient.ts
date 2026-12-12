
import { cookies } from "next/headers"; 

 type ApiOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
  next?: { revalidate?: number | false; tags?: string[] };
  cache?: RequestCache;
};

const BASE_URL = process.env.API_URL!;


 export interface ApiErrorResponse {
  success: boolean
  message: string
  error: {
    code: string,
    [key: string]: unknown
  }
}


export class ApiError extends Error {
  success: boolean;
  message: string;
  error: {
    code: string
    [key: string]: unknown
  };
  data: ApiErrorResponse;
  statusCode: number;

  constructor(response: ApiErrorResponse, statusCode: number = 500) {
    super(response.message);
    this.success = response.success;
    this.message = response.message;
    this.error = response.error;
    this.data = response;
    this.statusCode = statusCode;
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

async function getAuthToken(): Promise<string | undefined> {
  if (typeof window === "undefined") {
    // Server
    const cookieStore = await cookies();
    return cookieStore.get("access_token")?.value;
  }
  // Client – read from cookie or memory
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith("access_token="))
    ?.split("=")[1];
}


async function request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { params, next, cache, headers: customHeaders, ...rest } = options;

  let url = endpoint.startsWith("http")
    ? endpoint
    : `${BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  if (params) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) search.append(k, String(v));
    });
    const q = search.toString();
    if (q) url += (url.includes("?") ? "&" : "?") + q;
  }

  const headers = new Headers({
    "Content-Type": "application/json",
    Accept: "application/json",
    ...Object.fromEntries(new Headers(customHeaders || {}).entries()),
  });


  const token = await getAuthToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(url, {
    ...rest,
    headers,
    next,
    cache,
  });

  const contentType = res.headers.get("content-type");
  const body = contentType?.includes("application/json")
    ? await res.json()
    : await res.text();

    if (!res.ok) {
    // const message =
    //   typeof body === "object" &&
    //   body !== null &&
    //   "message" in body &&
    //   typeof body.message === "string"
    //     ? body.message
    //     : res.statusText;

       throw new ApiError(body as ApiErrorResponse,res.status);
     }
     
     return body as T;

}

export const api = {
  get: <T>(url: string, options?: ApiOptions) =>
    request<T>(url, { ...options, method: "GET" }),

  post: <T>(url: string, data?: unknown, options?: ApiOptions) =>
    request<T>(url, {
      ...options,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    }),

  put: <T>(url: string, data?: unknown, options?: ApiOptions) =>
    request<T>(url, {
      ...options,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    }),

  patch: <T>(url: string, data?: unknown, options?: ApiOptions) =>
    request<T>(url, {
      ...options,
      method: "PATCH",
      body: data ? JSON.stringify(data) : undefined,
    }),

  delete: <T>(url: string, options?: ApiOptions) =>
    request<T>(url, { ...options, method: "DELETE" }),
};