import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="bg-background pt-20 pb-0 px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Text content */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-muted border border-accent-light mb-6">
            <span className="text-xs font-medium text-accent">
              ✦ AI-Powered Job Search
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl font-bold leading-[1.15] text-text-primary mb-5 tracking-tight">
            Job hunting is hard.
            <br />
            Your tools shouldn&apos;t be.
          </h1>

          {/* Subtitle */}
          <p className="text-base text-text-secondary leading-relaxed mb-8 max-w-lg mx-auto">
            Set up your profile once. JobPilot finds the best opportunities,
            scores each job against your skills, and researches the company —
            so you arrive at every application fully prepared.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2.5 bg-overlay-dark text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="px-5 py-2.5 bg-surface border border-border text-text-primary text-sm font-medium rounded-lg hover:bg-surface-secondary transition-colors"
            >
              Find Your First Match
            </Link>
          </div>
        </div>

        {/* Dashboard screenshot */}
        <div className="max-w-5xl mx-auto">
          <div className="rounded-t-2xl border border-b-0 border-border shadow-[0px_8px_40px_rgba(0,0,0,0.08)] overflow-hidden">
            <Image
              src="/images/dashboard-demo.png"
              alt="JobPilot Dashboard — find and track jobs with AI-powered match scores"
              width={1200}
              height={750}
              className="w-full h-auto block"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
