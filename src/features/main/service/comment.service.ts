"use server"

import { updateTag } from "next/cache";
import { serverApi } from "@/src/common/lib/services/apiServer";
import { handleAsyncAction } from "@/src/common/lib/services/responseHandler";
import type { Response } from "@/src/common/types/api.type";
import { commentSchema } from "../schema/comment.schema";

export type comment_action = Response<null>;

export async function create_comment(
  prevState: comment_action,
  formData: FormData
): Promise<comment_action> {

  const parsed = commentSchema.safeParse({
    productId: formData.get("productId"),
    rate: formData.get("rate"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { success: false, status: 400, message: parsed.error.issues[0].message };
  }

  const response = await handleAsyncAction(
    serverApi.post<comment_action>("/product/comment", parsed.data, { auth: true })
  );

  if (response.success) {
    // refresh the cached product detail so the new comment shows up
    updateTag(`productDetail=${formData.get("slug")}`);
  }

  return response;
}
