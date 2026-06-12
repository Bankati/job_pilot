"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { insforge } from "@/lib/insforge";
import { posthog } from "@/lib/posthog-client";

export default function DashboardPage() {
  const router = useRouter();

  async function handleSignOut() {
    try {
      await insforge.auth.signOut();
    } catch {
      // clear the session cookie regardless of SDK error
    }
    posthog.capture("user_signed_out");
    posthog.reset();
    document.cookie = "jp_auth=; path=/; max-age=0";
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div
          className="w-12 h-12 rounded-[10px] mx-auto mb-5 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(45deg, var(--color-accent) 0%, var(--color-accent-deepest) 100%)",
          }}
        >
          <Image src="/logo.png" alt="" width={26} height={26} />
        </div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          You&apos;re in!
        </h1>
        <p className="text-text-secondary text-sm mb-8">
          Dashboard is coming soon. The full AI job-hunting experience is being
          built.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="px-5 py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Back to homepage
          </Link>
          <button
            onClick={handleSignOut}
            className="px-5 py-2.5 border border-border rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-secondary transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
