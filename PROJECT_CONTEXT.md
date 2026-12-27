# PROJECT_CONTEXT.md — scent-webapp (Frontend)

> Source of truth for this file:
> - `graphify-out/GRAPH_REPORT.md` (built from commit `11197f94`, dated 2026-12-15)
> - Current files read from the repo (commit `8041ce8` + uncommitted changes).
>
> **Note:** The graph report is older than the current code. Some files and
> features now in `src/` (product list, product detail, cart, theme, fixed
> header, scroll-to-top) are not in the graph. Both sources are used below,
> and the graph-only items are marked "(graph)".

Repo type: **FRONTEND** (Next.js 16 App Router). The backend lives in a
separate repo and is reached over HTTP.

---

## 1. Project Overview & Stack

- **App:** "نَفَس" (Nafas) — Persian, RTL (Right-to-Left) perfume / fragrance shop.
- **Language / locale:** Persian UI text, `lang="fa" dir="rtl"` in the root layout.
- **Framework:** Next.js `16.5.0` (App Router, `src/app`, Turbopack), React `19.3.1`, React DOM `19.3.1`.
- **Language:** TypeScript (`tsconfig.json`; path alias `@/src/...` -> `<root>/src/...`).
- **Styling:** Tailwind CSS v4 through `@tailwindcss/turbopack`, global CSS in `src/styles/globals.css`.
- **State:** Zustand `^5.1.0` with `persist` (localStorage).
- **Validation:** Zod `^4.6.7`.
- **Toasts:** Sonner `^2.0.8` (`<Toaster>` mounted in `ThemeSync`).
- **Server-only guard:** `server-only` `^0.0.1`.
- **Next config (`next.config.ts`):**
  - `cacheComponents: true`, `partialPrefetching: true` (Next 16 Cache Components).
  - Turbopack rule: `*.css` loaded with `@tailwindcss/turbopack`.
  - Rewrite: `/api/:path*` -> `http://localhost:4000/:path*` (dev backend).
  - Redirect: `/` -> `/home` (non-permanent).
  - Images: remote host `s3.ir-central1.arvanstorage.ir`, path `/scent-image/**`.
- **Fonts:** local `vazir` (`src/assets/fonts/Vazirmatn-Medium.ttf`) in `globals.css`; `next/font/google` Geist / Geist_Mono variables in root layout.
- **Dark mode:** class/attribute based (`.dark` and `data-theme="dark"` on `<html>`), toggled by Zustand `themeStore`, with a pre-hydration inline script in `src/app/layout.tsx`.

---

## 2. Subsystems & Module Boundaries

Graph summary: **169 nodes, 296 edges, 16 communities** (9 shown, 7 thin omitted),
99% EXTRACTED / 1% INFERRED edges, no import cycles.

### 2.1 App shell / routing (`src/app`)
- `layout.tsx` — root layout (html/body, fonts, theme init script, `ThemeSync`).
- `(main)/layout.tsx` — storefront layout: feature `Header` (static at top), scrollable content area (`#page-scroll`), `Footer`, `MobileNav`, `ScrollToTop`.
- `(auth)/layout.tsx` — centered auth card layout with `ThemeToggle` (client).
- `(dashboard)/layout.tsx` — empty file (placeholder only; route group exists).
- `error.tsx` — global error boundary (client) with reset + link to `/home`.
- `not-found.tsx` — 404 page.
- Routes confirmed:
  - `/` -> redirect to `/home`
  - `/home` (`(main)/home/page.tsx`)
  - `/product` (`(main)/product/page.tsx`, list + filters + search, metadata)
  - `/product/[slug]` (`(main)/product/[slug]/page.tsx`, detail; own `not-found.tsx`; `generateMetadata`)
  - `/login` (`(auth)/login/page.tsx`)
  - `/login/verification` (`(auth)/login/verification/page.tsx`, wrapped in `Suspense`)
  - `/dashboard/*` (route group only, no pages yet)

### 2.2 Auth subsystem (`src/features/auth`)
- Service: `auth.service.ts` (`"use server"`) — `login_Request`, `login_verification`, `logout`.
- Schema: `auth.schema.ts` — `phoneNumberSchema`, `otpCodeSchema`, `loginRequestSchema`, `loginVerificationSchema` (Zod, Persian messages, Persian->English digit transform).
- Types: `action_type.ts` — `loginRequest_action`, `loginVerification_action`, `logout_action` (all `Response<T>` wrappers).
- Components: `loginRequest.tsx`, `loginVerification.tsx`, `logout.tsx` (client components, `useActionState`).
- UI: `ui/verifyInput.tsx` (OTP input, graph calls it `OtpInput`).
- Token cookies: `src/common/lib/services/authToken.ts` (`"use server"`).
- Refresh middleware: `src/proxy.ts`.

### 2.3 Storefront / catalog subsystem (`src/features/main`)
- Services: `product.service.ts` (cached reads + auth reads + product search filter), `comment.service.ts` (`"use server"`, `create_comment`, `updateTag` for cache invalidation).
- Schema: `comment.schema.ts` (`commentSchema`).
- Types: `product.type.ts` (`productList`, `productDetail`, `variants`, `variantDetail`, `image`, `commentItem`, `ProductListQuery`, `ProductSort`, `ProductMeta`, `CategoryItem`, response aliases `product_list`, `product_detail`, `category_list`).
- Components:
  - `Header/` (`Header`, `TopHeader`, `DownHeader`, `Navbar`, `navbarData.ts`, `SearchBar`)
  - `Footer/` (`Footer`, `Newsletter`, `NewsletterForm`, `footerData.ts`)
  - `listCards.tsx`, `productCard.tsx`
  - `productList/` (`productListClient.tsx`, `filterSidebar.tsx`)
  - `productDetail/` (`gallery`, `productInfo`, `purchasePanel`, `productNotes`, `productAccordions`, `productReviews`, `commentForm`, `relatedProducts`, `productSkeleton`)
- `features/main/schema` and `features/main/ui` exist but are empty (or no files confirmed).

### 2.4 Common / shared layer (`src/common`)
- `lib/services/`: `apiClient.ts`, `apiServer.ts`, `authToken.ts`, `responseHandler.ts`.
- `lib/store/`: `authStore.ts`, `cartStore.ts`, `themeStore.ts`.
- `lib/util/`: `apiToast.ts` (toast text resolver), `digits.ts` (Persian/Arabic <-> English digits).
- `lib/hook/`: `useDebounce.ts`, `updateQueryParams.ts` (actually a pure util, not a hook).
- `types/`: `api.type.ts` (`Response<T>`), `auth.type.ts` (`role`, `userInfo`).
- `components/`: `apiToast.tsx`, `mobileNav.tsx`, `slider.tsx`, `themeSync.tsx`, `header.tsx` (old header still on disk, no longer imported by `(main)/layout.tsx`).
- `ui/`: `buttons/SubmitBt.tsx`, `buttons/themeToggle.tsx`, `buttons/scrollToTop.tsx`, `inputs/input.tsx`, `input-type.ts`, `inputDate.tsx`.
- `data/`: `category.json`, `data.json`, `location.json`, `product.json`, `prisma_model.md` (static/reference data, not wired into services in the read code).
- `assets/`: fonts, icons (`Landing/basket.webp`, `Landing/profile.svg`, `PIZA.png`, `favicon.ico`), images.

### 2.5 Styling / design system
- `src/styles/globals.css` (imported by root layout): Tailwind v4 theme tokens (`--color-page`, `surface`, `surface-subtle`, `surface-warm`, `elevated`, `ink`, `ink-secondary`, `ink-muted`, `ink-inverse`, `border-subtle/default/strong`, `primary`, `botanical`, `warm`, status colors, `shadow-card`). Light values in `:root`, dark values under `.dark, [data-theme="dark"]`. Custom variant: `@custom-variant dark`.
- `src/styles/oldGlobal.css`: NOT imported. Defines old `light-*` / `dark-*` tokens. Do not use those class names.

---

## 3. Folder & Layer Structure (confirmed)

```
src/
  app/
    layout.tsx, error.tsx, not-found.tsx
    (auth)/
      layout.tsx
      login/page.tsx
      login/verification/page.tsx
    (dashboard)/
      layout.tsx            # empty placeholder
    (main)/
      layout.tsx
      home/page.tsx
      product/page.tsx
      product/[slug]/page.tsx, not-found.tsx
  assets/
    fonts/Vazirmatn-Medium.ttf
    icons/ (PIZA.png, favicon.ico, Landing/basket.webp, Landing/profile.svg)
    images/ (Fragrance2.webp, image_placeHolder.webp)
  common/
    components/ (apiToast.tsx, header.tsx[old], mobileNav.tsx, slider.tsx, themeSync.tsx)
    data/ (category.json, data.json, location.json, product.json, prisma_model.md)
    lib/
      hook/ (useDebounce.ts, updateQueryParams.ts)
      services/ (apiClient.ts, apiServer.ts, authToken.ts, responseHandler.ts)
      store/ (authStore.ts, cartStore.ts, themeStore.ts)
      util/ (apiToast.ts, digits.ts)
    types/ (api.type.ts, auth.type.ts)
    ui/
      buttons/ (SubmitBt.tsx, themeToggle.tsx, scrollToTop.tsx)
      inputs/ (input.tsx, input-type.ts, inputDate.tsx)
  features/
    auth/
      components/ (loginRequest.tsx, loginVerification.tsx, logout.tsx)
      schema/auth.schema.ts
      service/auth.service.ts
      types/action_type.ts
      ui/verifyInput.tsx
    main/
      components/
        Header/ (Header.tsx, TopHeader.tsx, DownHeader.tsx, Navbar.tsx, navbarData.ts, SearchBar.tsx)
        Footer/ (Footer.tsx, Newsletter.tsx, NewsletterForm.tsx, footerData.ts)
        productList/ (productListClient.tsx, filterSidebar.tsx)
        productDetail/ (gallery, productInfo, purchasePanel, productNotes,
                        productAccordions, productReviews, commentForm,
                        relatedProducts, productSkeleton)
        listCards.tsx, productCard.tsx
      schema/comment.schema.ts
      service/ (product.service.ts, comment.service.ts)
      types/product.type.ts
      ui/ (empty)
  styles/ (globals.css, oldGlobal.css)
  proxy.ts
```

Layer convention (feature-sliced):
`app/` = routing + pages + layouts only -> `features/<name>/components` (UI) ->
`features/<name>/service` (server actions / data access) ->
`features/<name>/schema` (Zod) + `features/<name>/types` (TS types) ->
`common/` (shared api client, stores, UI primitives, utils, global types).

---

## 4. Key Hubs & Dependencies

### God nodes (most connected, from graph)
1. `next` — 16 edges (framework used by every layer)
2. `compilerOptions` — 16 edges (tsconfig)
3. `handleAsyncAction()` — 11 edges (central response normalizer)
4. `react` — 9 edges
5. `setAccessToken()` — 8 edges
6. `Verification()` — 7 edges
7. `OtpInput()` — 6 edges
8. `ProductList()` — 6 edges
9. `logout()` — 6 edges
10. `getAccessToken()` — 5 edges

### Dependency flow
- **Pages (`app/`) -> feature services -> `common/lib/services`**
  - `features/*/service` -> `api` (`apiClient.ts`) and/or `serverApi` (`apiServer.ts`) -> `handleAsyncAction` (`responseHandler.ts`) -> `Response<T>`.
  - `serverApi` -> `withServerAuth` -> `getAccessToken` (`authToken.ts`, cookies).
  - `auth.service.ts` -> `setAccessToken`, `removeAccessToken`, `removeRefreshToken`, `api`, `serverApi`, `handleAsyncAction`.
  - `product.service.ts` -> `api`, `serverApi`, `cacheTag`, `cacheLife` (`"use cache"`), `updateTag` in `comment.service.ts`.
- **Services -> `common/types`** (`Response<T>`), feature `types`, feature `schema` (Zod).
- **Client components -> server actions via `useActionState`** (`loginRequest`, `loginVerification`, `logout`, `commentForm`).
- **Client components -> stores** (`useAuthStore`, `useCartStore`, `useThemeStore`) -> localStorage persistence.
- **Client components -> `ApiToast` (`common/components/apiToast.tsx`) -> `resolveApiMessage`/`notifyApiResponse` (`common/lib/util/apiToast.ts`) -> Sonner `toast`.**
- **All UI -> `common/ui`** primitives (`SubmitBt`, `Input`, `ThemeToggle`, `VerifyInput`) and Tailwind theme tokens.
- **`src/proxy.ts` (Next 16 "proxy", former middleware)** -> `authToken.ts` (`setAccessToken`, `setRefreshToken`), calls `${API_URL}/auth/refresh` when a `/home/*` or `/dashboard/*` request has `refreshToken` but no `accessToken`.
- **Graph surprising edges:** `Logout()` -> `logout()` (INFERRED indirect call); `Login()` -> `Verification()`; `Verification()` -> `setAccessToken()` + `handleAsyncAction()`; `withServerAuth()` -> `getAccessToken()`.

### API contract as seen in frontend code
- Response envelope: `{ success, message?, status?, data?, meta?, redirect?, error? }` (`common/types/api.type.ts`).
- API error envelope: `{ success, message, error: { code, ... } }`; client throws `ApiError` with `statusCode`.
- `apiClient` base URL: server = `process.env.API_URL`, browser = `""` (rewrite `/api/*` -> backend). `credentials: "include"`.
- Endpoints used:
  - `POST /auth/login` (body: `{ phoneNumber }`) -> `{ data: { otpCode } }`
  - `POST /auth/login/otpCode` (body: `{ phoneNumber, otpCode }`) -> `{ data: { user: { userId, role }, accessToken } }` (client code currently calls `/api/auth/login/otpCode`)
  - `GET /auth/logout` (auth: true)
  - `POST /auth/refresh` (called from `proxy.ts`, cookie `refreshToken`)
  - `GET /product` (query: `page, limit, search, categoryId, collectionId, minPrice, maxPrice, inStock, isActive, minRate, sort`) -> list + `meta { page, limit, total, totalPage }`
  - `GET /product/slug/:slug` -> product detail
  - `POST /product/comment` (auth: true; body `{ productId, rate, content }`)
  - `GET /category` (query `limit`, `isActive`)
- Auth cookies: `accessToken` (httpOnly, 15 min), `refreshToken` (httpOnly, 7 days), `sameSite: lax`, `secure` in production.
- Auth store: persisted `auth-storage` `{ user: { userId, role }, isAuthenticate }`; role `"USER" | "ADMIN" | undefined`.
- Cart store: persisted `cart-storage` `{ items: CartItem[] }`, `calcDiscountedPrice(price, discount)`, max quantity 20 capped by stock.

---

## 5. Code Style & Naming Conventions

Derived from the files read. Follow these when adding code.

- **Indentation:** 2 spaces. Some files use CRLF line endings; both exist.
- **Quotes:** double quotes in most files; a few files use single quotes (`loginRequest.tsx`).
- **Semicolons:** mixed — follow the file you edit. New files: use semicolons.
- **Directives:** `"use client"` / `"use server"` at file top. Server actions live in `service/*.ts` files marked `"use server"` (or individual functions).
- **Imports:** path alias `@/src/...` for cross-folder imports; relative imports (`./`, `../`) inside the same feature folder.
- **Exports:** default export for React components; named exports for services, schemas, types, helpers, stores (`useXxxStore`), hooks (`useXxx`).
- **Components:** function components with arrow or `function` declaration; `const X = () => {}` in `features/main/components` and `app`; `export default function X()` in common UI / auth components.
- **Types/interfaces:** PascalCase for types; some lower-case names exist (`loginRequest`, `authState`, `role`, `variants`, `image`) — do not copy the bad ones into new code, but do not rename existing ones without a reason.
- **Response type aliases:** snake_case like `loginRequest_action`, `product_list`, `product_detail`, `category_list`, `comment_action`.
- **Server action signature:** `(prevState: X_action, formData: FormData): Promise<X_action>`, validated with `schema.safeParse(...)`; on failure return `{ success: false, status: 400, message: parsed.error.issues[0].message }`.
- **Service pattern:**
  - Read (cached): `"use cache"` + `cacheTag(...)` + `cacheLife(...)` + `safeRequest(...)` returning `Response<T>`.
  - Auth/action: `handleAsyncAction(serverApi.get/post(...) / api.post(...))`.
  - Client-side actions (e.g. in `loginVerification.tsx`): call `api.*` in a `try/catch` and convert `ApiError` to `Response`.
- **Error handling:** `handleAsyncAction` never throws; returns `{ success, status, message, error: { code } }`. Network failure -> status 503, code `NETWORK_ERROR`, Persian message. `apiClient` converts fetch failure to `ApiError(503, NETWORK_ERROR)`.
- **Messages:** all user-facing text is Persian. Zod messages in Persian. API error codes mapped to Persian in `common/lib/util/apiToast.ts` (add new codes there).
- **Digits:** convert Persian/Arabic digits to English before validation/API (`toEnglishDigits`); use `toPersianDigits` for display only.
- **Styling:** Tailwind utility classes inline; use semantic tokens from `globals.css` (`bg-page`, `bg-surface`, `bg-surface-subtle`, `bg-surface-warm`, `bg-elevated`, `text-ink`, `text-ink-secondary`, `text-ink-muted`, `text-ink-inverse`, `border-border-subtle/default/strong`, `text-botanical`, `bg-primary`, `shadow-card`). Do NOT use `light-*` / `dark-*` from `oldGlobal.css`. Container widths: `max-w-[1400px]` (header/footer/product pages) or `max-w-[1540px]` (main layout). Rounded cards: `rounded-[20px]` / `rounded-[24px]` / `rounded-[10px]`.
- **Accessibility:** `aria-label` in Persian on icon links/buttons, `focus-visible:outline` classes, `dir="rtl"` on page containers.
- **Dark mode:** automatic via theme tokens; for images/icons that do not change color, add `dark:invert` or a `dark:` class.
- **Comments:** short English comments, often after `//`; some commented-out code is left in place (do not treat it as active).
- **Next 16 rules:** read `node_modules/next/dist/docs/` before using a Next API (per project `AGENTS.md`). `proxy.ts` replaces middleware. `cacheComponents` is on — use `"use cache"`, `cacheTag`, `cacheLife`, `updateTag`; `params` and `searchParams` are Promises in pages.

---

## 6. Rules for AI

1. **Read this file, then `graphify-out/GRAPH_REPORT.md`, then the files you will touch.** The graph is stale; the code wins.
2. **Respect this structure:**
   - Route/page/layout only in `src/app/**`. No fetch calls or business logic directly in pages beyond calling services.
   - Feature UI in `src/features/<feature>/components` (or `ui` for small inputs).
   - Server data access and server actions in `src/features/<feature>/service`.
   - Zod schemas in `src/features/<feature>/schema`; TS types in `src/features/<feature>/types`.
   - Shared/reusable things (api client, stores, buttons, inputs, utils, global types) in `src/common/**`.
   - HTTP calls go through `api` / `serverApi` from `common/lib/services` — never raw `fetch` in features, except `src/proxy.ts`.
   - Server components use `serverApi` (or cached `api` with `"use cache"`); client components use `api` or call server actions.
3. **Match existing conventions** (section 5): 2-space indent, `@/src/...` alias, Persian user text, Zod validation with Persian messages, `Response<T>` envelope, `handleAsyncAction` for actions, `ApiToast` for feedback, semantic Tailwind tokens for light/dark.
4. **When creating a missing file**, mirror the nearest sibling in the same folder (naming, exports, formatting). Do not create a new pattern if one exists.
5. **Do not use** `src/styles/oldGlobal.css` tokens (`light-*`, `dark-*`) or the old `common/components/header.tsx` pattern. The active header is `features/main/components/Header/Header`.
6. **Do not invent backend contracts.** If an endpoint, field, or error code is not listed in section 4, ask or use the existing type files. Update `apiToast.ts` when a new error code is needed.
7. **Explain pros and cons honestly** when proposing a change: trade-offs, risk, and anything not verified.
8. **Do not change** public types (`Response`, `productDetail`, `productList`, `userInfo`, `role`), cookie names (`accessToken`, `refreshToken`), store keys (`auth-storage`, `cart-storage`, `theme-storage`), or URL routes without saying so explicitly.
9. **State what you did not verify.** Type check with `npx tsc --noEmit` only; do not claim UI behavior you did not see.
10. **Keep the RTL/Persian context:** new UI must work with `dir="rtl"` and both light and dark themes.
11. **Do not upgrade Next.js** without asking (project has upgrade reminders; respect user's choice).

---

## 7. Architecture Risks & Bottlenecks Found

1. **Stale graph report.** `GRAPH_REPORT.md` comes from commit `11197f94`. Newer modules (product list/detail, cart, theme, fixed header, scroll-to-top, comment service) are missing. Regenerate with `graphify update .`.
2. **Old header file still exists.** `src/common/components/header.tsx` is unused but still on disk. Two headers can confuse future edits; delete or keep clearly marked as deprecated.
3. **Dead stylesheet.** `src/styles/oldGlobal.css` is not imported, but the `light-*` / `dark-*` classes are still used nowhere except itself (after the header fix). Risk of copy-paste into new code.
4. **Mixed API prefix convention.** Server calls use `API_URL + /product`, browser calls use `"" + /api/...` through the rewrite. `loginVerification.tsx` hardcodes `/api/auth/login/otpCode` while `auth.service.ts` uses `/auth/login/otpCode`. Inconsistent and easy to break when rewriting changes.
5. **Duplicate login logic.** OTP verification exists both in `auth.service.ts` (server action, unused by the component) and inline in `loginVerification.tsx` (client). Two sources of truth for auth logic.
6. **Inconsistent type IDs.** `CategoryItem.id`, `ProductListQuery.categoryId`, `collectionId` are `number`, while product detail `category.id`, `productId`, `variant.id` are `string`. Also `variants.price` is `string` in list but `number` in `variantDetail`. Risk of parsing bugs and filter mismatch.
7. **Product search runs in the app layer.** `product.service.ts` fetches up to 50 products (`limit: 50`) and filters/sorts with a custom Persian fuzzy search when `search` is set. Costly, incomplete (only first 50), and duplicates backend search capability. Bottleneck at scale.
8. **Auth in proxy only for `/home` and `/dashboard`.** `/product` and `/product/[slug]` are not matched by `proxy.ts`, so token refresh does not happen there. Server pages check `getAccessToken()` but do not refresh.
9. **Cookie writing from a client/server action mix.** `authToken.ts` is marked `"use server"` but has a browser branch reading `document.cookie`; httpOnly cookies cannot be read from JS, so that branch always returns `undefined`. `setAccessToken` is also called from a client component (`loginVerification.tsx`), which only works when it is invoked as a server action.
10. **`apiClient` auth option disabled.** The `auth` branch in `request()` is commented out; only `serverApi` attaches the `Authorization` header. Browser `api` calls rely on cookies alone. `postRaw` bypasses error handling and JSON error parsing.
11. **Inconsistent error messages.** `safeRequest` in `product.service.ts` still returns English `"internal server error"` / raw `error` for non-`ApiError` errors, while `handleAsyncAction` returns Persian `NETWORK_ERROR`. `responseHandler.ts` logs to console on every API error.
12. **Weak cohesion in graph hubs.** `package.json` (0.07), `loginVerification.tsx` (0.14), `compilerOptions` (0.11/about) show that `loginVerification.tsx` is a high-coupling bridge (UI + schema + API + store + cookies in one file). Consider splitting.
13. **Empty / placeholder pieces.** `src/app/(dashboard)/layout.tsx` is empty; `features/main/ui` is empty; `src/common/components/slider.tsx` exists without clear graph links; `features/main/components/Header/navbarData.ts` links point to `/`, `/courses`, `/help`, `/about` which are not implemented routes (only `/`, `/home`, `/product`, `/product/[slug]`, `/login`, `/login/verification` exist).
14. **`home/page.tsx` is still a demo scaffold.** Dynamic import with `loading...` string, repeated product lists with empty 200px blocks, `Logout` button on the home page, hardcoded padding `px-10`. Not production-ready layout.
15. **Global scroll container change.** `(main)/layout.tsx` now scrolls inside `#page-scroll` (`h-dvh` + `overflow-y-auto`) so the header stays static. Any future code that uses `window.scrollY` / `window.scrollTo` inside main pages must use `#page-scroll` instead, or it will not work.
16. **Next 16 cache invalidation coupling.** `comment.service.ts` calls `updateTag("productDetail=<slug>")` with the slug from `formData`. If the tag format in `product.service.ts` changes, comments silently stop refreshing.
17. **Environment value hidden.** `.env` (not readable here) likely contains `API_URL`. Both server rendering and `proxy.ts` read `process.env.API_URL`; if missing, fetch URLs become `undefined/...` and fail.
18. **No test or lint evidence.** No test files were found. `tsc --noEmit` currently reports pre-existing errors in generated `.next/**/validator.ts` (from the empty `(dashboard)/layout.tsx`, old `product/page.tsx` state, missing `app/page.tsx` at build time). Not caused by feature code, but it hides real errors.

---

## 8. Missing Details to Confirm

- **Graph report freshness:** run `graphify update .` and compare to HEAD; the current file is from `11197f94`.
- **`.env` variable names and values** (at least `API_URL`) and any browser-exposed env (`NEXT_PUBLIC_*`).
- **Backend repo contract:** exact base path (`/api` vs root), auth endpoints (`/auth/refresh` OK/error shapes, `/auth/logout` method), product/comment/category field shapes, error codes. Only the frontend's expectations are listed above.
- **Dashboard area:** is `(dashboard)` planned? What pages, roles, and guards? Only an empty `layout.tsx` exists.
- **Cart behavior:** `cartStore` exists, but no cart page or API endpoints are confirmed. Is the cart client-only, or synced to the backend?
- **Wishlist / favorites:** `productList` has `isFavorites` and `favorites` fields; no service or UI uses them yet.
- **Search:** is the fuzzy client-side search in `product.service.ts` a temporary workaround? Should it move to the backend?
- **Auth flow decisions:** should `/login/verification` use the server action in `auth.service.ts` instead of the inline client version? Should `/product` also be covered by `proxy.ts` refresh?
- **Old header** (`src/common/components/header.tsx`) and **`oldGlobal.css`**: keep, delete, or archive?
- **Design tokens:** are `src/assets/images/*` and `src/common/data/*.json` still used, or leftovers?
- **Backend error code list:** `apiToast.ts` has a guessed mapping; confirm the real code names with the backend.
- **Code style configs:** `.prettierrc`, `.eslintrc` / `eslint.config.*` content was not read. Confirm formatter rules (quotes, semicolons, line endings) and whether `npm run lint` should pass.
- **Deployment / environment:** where `API_URL` points in production, image storage domain, and whether the `/api` rewrite is dev-only (currently hardcoded to `http://localhost:4000`).
