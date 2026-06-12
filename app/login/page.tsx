"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { insforge } from "@/lib/insforge";

const URL_ERROR_MESSAGES: Record<string, string> = {
  auth_failed: "Authentication failed. Please try again.",
  timeout: "Sign-in timed out. Please try again.",
};

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const searchParams = useSearchParams();
  const urlErrorKey = searchParams.get("error");

  const [loading, setLoading] = useState<"google" | "github" | null>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);

  const displayError =
    oauthError ??
    (urlErrorKey
      ? (URL_ERROR_MESSAGES[urlErrorKey] ?? "Something went wrong. Please try again.")
      : null);

  async function handleOAuth(provider: "google" | "github") {
    setLoading(provider);
    setOauthError(null);
    const { error } = await insforge.auth.signInWithOAuth(provider, {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    if (error) {
      setOauthError(error.message);
      setLoading(null);
    }
    // On success the browser auto-redirects to the OAuth provider
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2.5 mb-6">
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
              style={{
                background:
                  "linear-gradient(45deg, var(--color-accent) 0%, var(--color-accent-deepest) 100%)",
              }}
            >
              <Image src="/logo.png" alt="" width={20} height={20} />
            </div>
            <span className="text-[19px] font-bold leading-7 text-text-darkest">
              jobpilot
            </span>
          </Link>
          <h1 className="text-[22px] font-bold text-text-primary">
            Welcome back
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Sign in to continue your job search
          </p>
        </div>

        {/* Card */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-[0_1px_6px_0_rgba(0,0,0,0.06)]">
          {displayError && (
            <div className="mb-5 p-3 bg-error-light border border-error-border rounded-lg text-sm text-error-text">
              {displayError}
            </div>
          )}

          <div className="flex flex-col gap-3">
            {/* Google */}
            <button
              onClick={() => handleOAuth("google")}
              disabled={loading !== null}
              className="flex items-center justify-center gap-3 w-full px-4 py-3 border border-border rounded-lg text-text-primary font-medium text-sm hover:bg-surface-secondary transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === "google" ? <Spinner /> : <GoogleIcon />}
              Continue with Google
            </button>

            {/* GitHub */}
            <button
              onClick={() => handleOAuth("github")}
              disabled={loading !== null}
              className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-github text-github-foreground rounded-lg font-medium text-sm hover:bg-github-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === "github" ? (
                <Spinner className="text-white" />
              ) : (
                <GitHubIcon />
              )}
              Continue with GitHub
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-text-muted leading-relaxed">
            By signing in, you agree to our{" "}
            <Link
              href="/terms"
              className="underline underline-offset-2 hover:text-text-secondary transition-colors"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`w-4 h-4 animate-spin ${className}`}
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
  );
}
