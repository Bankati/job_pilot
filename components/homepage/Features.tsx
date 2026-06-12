import Image from "next/image";
import Link from "next/link";

export function Features() {
  return (
    <>
      {/* Testimonial */}
      <section className="bg-surface-secondary py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Quote mark */}
          <svg
            className="mx-auto mb-8"
            width="44"
            height="36"
            viewBox="0 0 44 36"
            fill="none"
          >
            <path
              d="M0 36V21.6C0 9.6 6.6 2.7 19.8 0L21.6 3.6C15.9 5.1 12.6 8.4 11.7 13.5H18V36H0ZM26 36V21.6C26 9.6 32.6 2.7 45.8 0L47.6 3.6C41.9 5.1 38.6 8.4 37.7 13.5H44V36H26Z"
              fill="var(--color-accent)"
              fillOpacity="0.15"
            />
          </svg>

          <p className="text-[19px] font-medium text-text-primary leading-relaxed mb-10">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open my
            dashboard to see interviews waiting. It feels like cheating. Had 3
            offers on the table simultaneously.&rdquo;
          </p>

          <div className="flex items-center justify-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Alex Rivera"
              width={44}
              height={44}
              className="rounded-full"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-text-primary">
                Alex Rivera
              </p>
              <p className="text-sm text-text-muted">Software Engineer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-deepest) 100%)",
        }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-20"
          style={{ background: "var(--color-accent-light)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -right-16 w-[480px] h-[480px] rounded-full opacity-10"
          style={{ background: "var(--color-accent-foreground)" }}
          aria-hidden="true"
        />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Your next job search can feel
            <br />a lot less overwhelming
          </h2>
          <p className="text-base mb-10" style={{ color: "rgba(255,255,255,0.8)" }}>
            Set up your profile in minutes. Let the agent do the heavy lifting.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/login"
              className="px-6 py-3 bg-white text-text-primary text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 text-white text-sm font-semibold rounded-lg transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.4)" }}
            >
              Find Your First Match
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
