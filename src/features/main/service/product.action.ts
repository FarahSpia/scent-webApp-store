"use server";

import { getAccessToken } from "@/src/common/lib/services/authToken";
import { getProductList, getUserProductList } from "./product.service";
import type { productList } from "../types/product.type";

const SLIDER_LIMIT = 7;

export async function getFilteredSliderProducts(
  categoryId?: string
): Promise<productList[]> {
  const token = await getAccessToken();
  const params = {
    limit: SLIDER_LIMIT,
    page: 1,
    ...(categoryId && categoryId !== "all" ? { categoryId } : {}),
  };

  const res = token
    ? await getUserProductList(params)
    : await getProductList(params);

  return (res?.data ?? []).slice(0, SLIDER_LIMIT);
}
