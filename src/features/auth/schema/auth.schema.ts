import { z } from "zod";
import { toEnglishDigits as convertDigits } from "@/src/common/lib/util/digits";

// convert persian / arabic digits to english ones
const toEnglishDigits = (value:string) => convertDigits(value).trim();

export const phoneNumberSchema = z
  .string({ error: "شماره موبایل را وارد کنید" })
  .transform(toEnglishDigits)
  .pipe(
    z.string()
      .min(1, "شماره موبایل را وارد کنید")
      .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)")
  );

export const otpCodeSchema = z
  .string({ error: "کد تایید را وارد کنید" })
  .transform(toEnglishDigits)
  .pipe(
    z.string()
      .min(1, "کد تایید را وارد کنید")
      .regex(/^\d{6}$/, "کد تایید باید ۶ رقم باشد")
  );

export const loginRequestSchema = z.object({
  phoneNumber: phoneNumberSchema,
});

export const loginVerificationSchema = z.object({
  phoneNumber: phoneNumberSchema,
  otpCode: otpCodeSchema,
});
