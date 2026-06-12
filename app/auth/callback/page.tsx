"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { insforge } from "@/lib/insforge";
import { posthog } from "@/lib/posthog-client";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      posthog.capture("login_failed", { reason: "timeout" });
      router.replace("/login?error=timeout");
    }, 10_000);

    async function handleCallback() {
      try {
        const { data } = await insforge.auth.getCurrentUser();
        clearTimeout(timeout);
        if (data?.user) {
          posthog.identify(data.user.id, { email: data.user.email });
          posthog.capture("user_signed_in", { method: "oauth" });
          document.cookie = "jp_auth=1; path=/; max-age=2592000; SameSite=Lax";
          router.replace("/dashboard");
        } else {
          posthog.capture("login_failed", { reason: "no_user" });
          router.replace("/login?error=auth_failed");
        }
      } catch {
        clearTimeout(timeout);
        posthog.capture("login_failed", { reason: "exception" });
        router.replace("/login?error=auth_failed");
      }
    }

    handleCallback();

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-10 h-10 rounded-[10px] flex items-center justify-center"
          style={{
            background:
              "linear-gradient(45deg, var(--color-accent) 0%, var(--color-accent-deepest) 100%)",
          }}
        >
          <Image src="/logo.png" alt="" width={22} height={22} />
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <svg
            className="w-4 h-4 animate-spin text-accent"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Signing you in…
        </div>
      </div>
    </div>
  );
}
