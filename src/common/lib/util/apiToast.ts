import { toast } from "sonner";
import type { Response } from "@/src/common/types/api.type";

const PERSIAN_CHAR_REGEX = /[\u0600-\u06FF]/;

const CODE_MESSAGES: Record<string, string> = {
  UNAUTHORIZED: "برای ادامه، ابتدا وارد حساب کاربری خود شوید",
  INVALID_TOKEN: "نشست شما منقضی شده است، دوباره وارد شوید",
  TOKEN_EXPIRED: "نشست شما منقضی شده است، دوباره وارد شوید",
  NO_TOKEN: "برای ادامه، ابتدا وارد حساب کاربری خود شوید",
  FORBIDDEN: "شما دسترسی لازم برای این عملیات را ندارید",
  ACCESS_DENIED: "شما دسترسی لازم برای این عملیات را ندارید",
  NOT_FOUND: "مورد درخواستی یافت نشد",
  PRODUCT_NOT_FOUND: "محصول مورد نظر یافت نشد",
  USER_NOT_FOUND: "کاربر یافت نشد",
  INVALID_OTP: "کد تایید واردشده صحیح نیست",
  OTP_INVALID: "کد تایید واردشده صحیح نیست",
  OTP_EXPIRED: "کد تایید منقضی شده است، دوباره درخواست دهید",
  OTP_LIMIT: "تعداد تلاش‌ها بیش از حد مجاز است، کمی بعد دوباره تلاش کنید",
  TOO_MANY_REQUESTS: "تعداد درخواست‌ها زیاد است، لطفاً کمی صبر کنید",
  RATE_LIMIT: "تعداد درخواست‌ها زیاد است، لطفاً کمی صبر کنید",
  VALIDATION_ERROR: "اطلاعات واردشده معتبر نیست",
  BAD_REQUEST: "درخواست نامعتبر است",
  DUPLICATE: "این مورد قبلاً ثبت شده است",
  ALREADY_EXISTS: "این مورد قبلاً ثبت شده است",
  CONFLICT: "تداخل در اطلاعات ثبت‌شده وجود دارد",
  OUT_OF_STOCK: "موجودی محصول کافی نیست",
  INSUFFICIENT_STOCK: "موجودی محصول کافی نیست",
  INTERNAL_ERROR: "خطایی در سرور رخ داده است، لطفاً دوباره تلاش کنید",
  SERVER_ERROR: "خطایی در سرور رخ داده است، لطفاً دوباره تلاش کنید",
  NETWORK_ERROR: "خطا در برقراری ارتباط با سرور، اتصال اینترنت را بررسی کنید",
};

const ENGLISH_MESSAGE_PATTERNS: Array<[RegExp, string]> = [
  [/unauthorized|not authorized|unauthenticated/i, "برای ادامه، ابتدا وارد حساب کاربری خود شوید"],
  [/forbidden|permission|access denied/i, "شما دسترسی لازم برای این عملیات را ندارید"],
  [/not found/i, "مورد درخواستی یافت نشد"],
  [/invalid otp|wrong otp|otp.*invalid/i, "کد تایید واردشده صحیح نیست"],
  [/otp.*expired|expired.*otp/i, "کد تایید منقضی شده است"],
  [/too many|rate limit/i, "تعداد درخواست‌ها زیاد است، لطفاً کمی صبر کنید"],
  [/already exists|duplicate/i, "این مورد قبلاً ثبت شده است"],
  [/validation|invalid/i, "اطلاعات واردشده معتبر نیست"],
  [/network|failed to fetch|fetch failed|econnrefused|enotfound|timeout/i, "خطا در برقراری ارتباط با سرور، اتصال اینترنت را بررسی کنید"],
  [/internal server error|eternal server error|something went wrong/i, "خطایی در سرور رخ داده است، لطفاً دوباره تلاش کنید"],
];

const STATUS_MESSAGES: Record<number, string> = {
  200: "عملیات با موفقیت انجام شد",
  201: "با موفقیت ثبت شد",
  204: "با موفقیت انجام شد",
  400: "اطلاعات واردشده معتبر نیست",
  401: "برای ادامه، ابتدا وارد حساب کاربری خود شوید",
  403: "شما دسترسی لازم برای این عملیات را ندارید",
  404: "مورد درخواستی یافت نشد",
  409: "این مورد قبلاً ثبت شده است",
  422: "اطلاعات واردشده قابل پردازش نیست",
  429: "تعداد درخواست‌ها زیاد است، لطفاً کمی صبر کنید",
  500: "خطایی در سرور رخ داده است، لطفاً دوباره تلاش کنید",
  502: "سرور موقتاً در دسترس نیست، کمی بعد تلاش کنید",
  503: "سرویس موقتاً در دسترس نیست، کمی بعد تلاش کنید",
};

export interface ApiToastOptions {
  successMessage?: string;
  errorMessage?: string;
  showOnSuccess?: boolean;
  showOnError?: boolean;
  statusMessages?: Record<number, string>;
  codeMessages?: Record<string, string>;
}

function extractErrorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === "string" && code.trim()) {
      return code.trim().toUpperCase();
    }
  }
  return undefined;
}

export function resolveApiMessage<T>(
  response: Response<T>,
  options: ApiToastOptions = {}
): string {
  const code = extractErrorCode(response.error);
  const rawMessage = response.message?.trim();

  if (response.success) {
    if (options.successMessage) return options.successMessage;
    if (rawMessage && PERSIAN_CHAR_REGEX.test(rawMessage)) return rawMessage;
    if (response.status && options.statusMessages?.[response.status]) {
      return options.statusMessages[response.status];
    }
    if (response.status && STATUS_MESSAGES[response.status]) {
      return STATUS_MESSAGES[response.status];
    }
    return "عملیات با موفقیت انجام شد";
  }

  // 1. Per-call code/status overrides take highest priority on errors
  if (code && options.codeMessages?.[code]) {
    return options.codeMessages[code];
  }
  if (response.status && options.statusMessages?.[response.status]) {
    return options.statusMessages[response.status];
  }

  // 2. If backend/Zod already returned a Persian message, show it
  if (rawMessage && PERSIAN_CHAR_REGEX.test(rawMessage)) {
    return rawMessage;
  }

  // 3. Map known API error codes
  if (code && CODE_MESSAGES[code]) {
    return CODE_MESSAGES[code];
  }

  // 4. Map common English API messages
  if (rawMessage) {
    for (const [pattern, persianText] of ENGLISH_MESSAGE_PATTERNS) {
      if (pattern.test(rawMessage)) return persianText;
    }
  }

  // 5. Fallback by HTTP status code
  if (response.status && STATUS_MESSAGES[response.status]) {
    return STATUS_MESSAGES[response.status];
  }

  return options.errorMessage ?? "خطایی رخ داده است، لطفاً دوباره تلاش کنید";
}

export function notifyApiResponse<T>(
  response: Response<T>,
  options: ApiToastOptions = {}
) {
  const { showOnSuccess = true, showOnError = true } = options;

  if (response.status === undefined && !response.message && !response.error) {
    return;
  }

  if (response.success) {
    if (!showOnSuccess) return;
    toast.success(resolveApiMessage(response, options));
    return;
  }

  if (!showOnError) return;
  toast.error(resolveApiMessage(response, options));
}
