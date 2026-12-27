// import { getAuthToken } from "./authToken";


 export type ApiOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
  next?: { revalidate?: number | false; tags?: string[] };
  cache?: RequestCache;
  auth?:boolean
};

const BASE_URL = 
 typeof window === "undefined" ?
  process.env.API_URL! 
  : "";
 
  // console.log("BASE_URL ===",BASE_URL);  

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
  error?: {
    code: string;
    [key: string]: unknown;
  };
  data: Partial<ApiErrorResponse>;
  statusCode: number;

  constructor(response: Partial<ApiErrorResponse> = {}, statusCode: number = 500) {
  const defaultMessage =
    statusCode === 500
      ? 'Internal server error. Please try again later.'
      : 'Something went wrong.';

  const message = response?.message || defaultMessage;

  super(message);
  this.success = response?.success ?? false;
  this.message = message;
  this.error = response?.error;
  this.data = response;
  this.statusCode = statusCode;
  this.name = 'ApiError';
  Object.setPrototypeOf(this, ApiError.prototype);
}
}




async function request<T>(endpoint: string,options: ApiOptions = {}): Promise<T> {
  const { params, next, cache,headers: customHeaders, ...rest } = options;

  let url = endpoint.startsWith("http") || endpoint.startsWith("https")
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

   
  // if(auth){
  //   const token = await getAuthToken();
  //   if(token) headers.set("Authorization", `Bearer ${token}`);
  // }

  let res: Response;
  try {
    res = await fetch(url, {
      ...rest,
      headers,
      next,
      cache,
      credentials: "include",
    });
  } catch {
    // Network unreachable (offline, DNS, timeout...)
    throw new ApiError(
      {
        success: false,
        message: "اتصال به سرور برقرار نشد، اتصال اینترنت خود را بررسی کنید",
        error: { code: "NETWORK_ERROR" },
      },
      503
    );
  }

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


  //raw method

  async postRaw<T>(endpoint: string, body?: unknown, options?: RequestInit) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data: T = await response.json();
  return { data, response };
}

};