import { createClient } from "@insforge/sdk";

// createClient() is SSR-safe — it stores config only and does not access browser globals.
// Auth methods (signInWithOAuth, getCurrentUser, etc.) are only called from useEffect/handlers,
// which run client-side only.
export const insforge = createClient({
  baseUrl: process.env.NEXT_PUBLIC_INSFORGE_PROJECT_URL!,
  anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
});
