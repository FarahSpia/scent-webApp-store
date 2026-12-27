import type {
    product_list,
    productList,
    ProductListQuery,
    ProductMeta
} from "../../types/product.type";


//helper/////////////////////
export function normalizePersian(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // strip Arabic/Persian diacritics (e.g. kasra in سکوتِ)
    .replace(/\u200c/g, " ") // replace zero-width non-joiner with space
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/أ|إ|آ/g, "ا")
    .replace(/\s+/g, " ")
    .trim();
}

export function isWithinEditDistanceOne(a: string, b: string): boolean {
  const lenDiff = Math.abs(a.length - b.length);
  if (lenDiff > 1) return false;
  if (a === b) return true;

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }

  if (i < a.length || j < b.length) edits++;
  return edits <= 1;
}

export function scoreProductSearch(product: productList, rawQuery: string): number {
  const q = normalizePersian(rawQuery);
  if (!q) return 1;

  const title = normalizePersian(product.title ?? "");
  const desc = normalizePersian(product.shortDescription ?? "");
  const combined = `${title} ${desc}`.trim();

  // Exact substring match in title/description (highest priority)
  if (title.includes(q)) return 3;
  if (combined.includes(q)) return 2;

  // Token-level containment + 1-character typo tolerance
  const queryTokens = q.split(" ").filter(Boolean);
  const targetTokens = combined.split(" ").filter(Boolean);

  const allTokensMatch = queryTokens.every((qt) =>
    targetTokens.some((tt) => {
      if (tt.includes(qt)) return true;
      if (qt.length >= 2 && isWithinEditDistanceOne(qt, tt)) return true;
      // Also check prefix slice if target word is longer by >1 chars
      if (qt.length >= 3 && tt.length > qt.length) {
        return isWithinEditDistanceOne(qt, tt.slice(0, qt.length));
      }
      return false;
    })
  );

  if (allTokensMatch) return 1;

  // Single-word whole-title 1-letter tolerance (e.g. missing/extra 1 letter)
  if (
    q.length >= 3 &&
    (isWithinEditDistanceOne(q, title.replace(/\s+/g, "")) ||
      title.replace(/\s+/g, "").includes(q.replace(/\s+/g, "")))
  ) {
    return 1;
  }

  return 0;
}

export function applySearchFilter(
  response: product_list,
  query: ProductListQuery
): product_list {
  const search = query.search?.trim();
  if (!search || !response.success || !Array.isArray(response.data)) {
    return response;
  }

  const page = query.page ?? 1;
  const limit = query.limit ?? 12;

  const scored = response.data
    .map((item) => ({ item, score: scoreProductSearch(item, search) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  const total = scored.length;
  const totalPage = Math.max(Math.ceil(total / limit), 1);
  const start = (page - 1) * limit;
  const paged = scored.slice(start, start + limit);

  const meta: ProductMeta = {
    page,
    limit,
    total,
    totalPage,
  };

  return {
    ...response,
    data: paged,
    meta,
  };
}

export function buildProductParams(query: ProductListQuery, omitSearch = false) {
  return {
    page: omitSearch ? 1 : (query.page ?? 1),
    limit: omitSearch ? 50 : (query.limit ?? 12),
    search: omitSearch ? undefined : query.search || undefined,
    categoryId: query.categoryId,
    collectionId: query.collectionId,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    inStock: query.inStock ? true : undefined,
    isActive: query.isActive,
    minRate: query.minRate,
    sort: query.sort ?? "popular",
  };
}
///////////////////