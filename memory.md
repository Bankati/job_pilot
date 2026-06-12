# Memory — Auth Build (02)

Last updated: 2026-06-12

## What was built

**Phase 1 — Foundation: 01 Homepage** (completed last session, carried forward)
- All 7 homepage sections built and verified in browser. See previous memory for full file list.

**Phase 1 — Foundation: 02 Auth** (completed this session)
- `.env.local` — InsForge credentials stored under `NEXT_PUBLIC_INSFORGE_PROJECT_URL` and `NEXT_PUBLIC_INSFORGE_ANON_KEY` [values redacted — see .env.local]
- `lib/insforge.ts` — single `createClient()` singleton exported as `insforge`. SSR-safe (confirmed: config-only init, no browser globals accessed at module level).
- `middleware.ts` — edge middleware guarding `/dashboard/:path*`, `/profile/:path*`, `/find-jobs/:path*`. Checks for `jp_auth` cookie; redirects unauthenticated requests to `/login`.
- `app/login/page.tsx` — client component. Suspense wrapper + `LoginForm` inner component using `useSearchParams()`. Google and GitHub OAuth via `insforge.auth.signInWithOAuth()`. Reads `?error=` query param from URL (maps `auth_failed` / `timeout` to human messages). Uses design tokens for error display (`bg-error-light`, `border-error-border`, `text-error-text`) and GitHub button (`bg-github`, `hover:bg-github-hover`).
- `app/auth/callback/page.tsx` — client component. Calls `getCurrentUser()` on mount; sets `jp_auth` cookie on success and redirects to `/dashboard`. Has 10-second timeout (redirects to `/login?error=timeout`) and try/catch (redirects to `/login?error=auth_failed`).
- `app/dashboard/page.tsx` — placeholder client component. "You're in!" message. Sign-out button: try/catch around `insforge.auth.signOut()`, always clears `jp_auth` cookie and redirects to `/login`.
- `app/globals.css` — added error surface tokens (`--color-error-light`, `--color-error-border`, `--color-error-text`) and GitHub brand tokens (`--color-github`, `--color-github-hover`, `--color-github-foreground`) to `@theme`.

## Decisions made

- **Auth cookie strategy**: `jp_auth=1` is a non-httpOnly presence cookie (30-day, SameSite=Lax). Middleware uses it for fast UX redirect only — not a security boundary. Real security is InsForge's backend RLS. This is intentional.
- **InsForge env var naming**: The env file uses `NEXT_PUBLIC_INSFORGE_PROJECT_URL` for the backend URL (not `NEXT_PUBLIC_INSFORGE_URL` — that variable holds a project key, not a URL). `lib/insforge.ts` reads `NEXT_PUBLIC_INSFORGE_PROJECT_URL`.
- **Suspense wrapper on login page**: `useSearchParams()` in Next.js App Router requires the calling component to be inside a `Suspense` boundary. Pattern used: default export is a thin wrapper, `LoginForm` is the inner component with the hook.
- **`/find-jobs/:path*` matcher covers `/find-jobs/[id]`**: Next.js `:path*` matches zero or more segments, so the single matcher covers both `/find-jobs` and `/find-jobs/123`.
- **No `lib/insforge-server.ts`**: Previous plan called for separate browser/server clients. Decided to use a single client (`lib/insforge.ts`) since all auth operations happen client-side. Server-side client will be added when DB queries in Server Components are needed (Phase 1 step 04).

## Problems solved

- **"We could not start that sign-in method"**: `NEXT_PUBLIC_INSFORGE_URL` was set to a project key (not a URL). Fixed by adding `NEXT_PUBLIC_INSFORGE_PROJECT_URL` with the correct backend URL and updating `lib/insforge.ts` to read from it.
- **Design system drift in error display**: Raw `bg-red-50` etc. were replaced by adding proper `--color-error-*` tokens to `@theme` and using them as utility classes.
- **GitHub button colours not in design system**: Added `--color-github` / `--color-github-hover` / `--color-github-foreground` to `@theme`.

## Current state

- Homepage: fully built and verified.
- Auth: fully built and reviewed. All review issues (Critical + Important + Minor) resolved. TypeScript passes with 0 errors.
- InsForge backend: Google and GitHub OAuth providers are enabled. No database tables yet. No storage buckets yet.
- Routes `/dashboard`, `/profile`, `/find-jobs` are protected by middleware. Dashboard is a placeholder.

## Next session starts with

**03 PostHog Initialization**:
1. `npm install posthog-js`
2. Create `lib/posthog-client.ts` — browser PostHog singleton
3. Create `lib/posthog-server.ts` — server-side PostHog for SSR events
4. Wrap root layout (`app/layout.tsx`) with a `PostHogProvider` component
5. Identify user on login (after `getCurrentUser()` succeeds in the callback page)
6. Reset PostHog on sign-out (in the dashboard sign-out handler)

## Open questions

- PostHog API key not yet set. Will need to be added to `.env.local` as `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` before PostHog init works.
- `lib/insforge-server.ts` (server-side InsForge client for DB queries in Server Components) — not yet created. Needed for Phase 1 step 04 (Database Schema) when Server Components start fetching data.
