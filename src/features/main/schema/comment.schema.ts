import { z } from "zod";

export const commentSchema = z.object({
  productId: z.string().min(1, "محصول نامعتبر است"),
  rate: z.coerce
    .number({ error: "امتیاز را انتخاب کنید" })
    .int("امتیاز را انتخاب کنید")
    .min(1, "امتیاز را انتخاب کنید")
    .max(5, "امتیاز را انتخاب کنید"),
  content: z.string().trim().min(5, "دیدگاه باید حداقل ۵ کاراکتر باشد"),
});
