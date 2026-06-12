import { createClient } from "@insforge/sdk";

// Server-side InsForge client for use in Server Components and Route Handlers.
// Same credentials as the browser client — RLS enforces row-level access.
// Do not import this in Client Components; use lib/insforge.ts there.
export const insforgeServer = createClient({
  baseUrl: process.env.NEXT_PUBLIC_INSFORGE_PROJECT_URL!,
  anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
});
