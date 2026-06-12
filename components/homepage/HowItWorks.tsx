import Image from "next/image";

function CheckIcon() {
  return (
    <div className="w-5 h-5 rounded-full bg-success-lightest flex items-center justify-center shrink-0 mt-0.5">
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
        <path
          d="M1 4L3.5 6.5L9 1"
          stroke="var(--color-success)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-surface py-28 px-6">
      <div className="max-w-[1440px] mx-auto space-y-28">

        {/* Feature 1 — Job Discovery: text left, image right */}
        <div className="grid grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-success-lightest mb-6">
              <span className="text-xs font-medium text-success-foreground tracking-wide">
                JOB DISCOVERY
              </span>
            </div>
            <h2 className="text-[32px] font-semibold text-text-primary mb-8 leading-tight">
              Manage Your Job Search
              <br />
              With Ease
            </h2>
            <div className="space-y-7">
              <div>
                <p className="text-sm font-semibold text-text-primary mb-1.5">
                  Find Jobs Matching Your Profile
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Our agent searches Adzuna and uses GPT-4o to score every listing
                  against your actual skills — so you only see roles worth applying to.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary mb-1.5">
                  Know the Company Before You Apply
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  One click launches a research agent that browses the company&apos;s
                  public pages and builds a full dossier — tech stack, culture, why
                  the role exists, and interview prep tailored to you.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary mb-1.5">
                  Keep Track of Every Application
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Every job lives in your dashboard with match scores, skills gaps,
                  and company research — all in one place.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border shadow-[0px_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
            <Image
              src="/images/jobs-lists.png"
              alt="Jobs list with AI match scores"
              width={640}
              height={480}
              className="w-full h-auto block"
            />
          </div>
        </div>

        {/* Feature 2 — Research Agent: image left, text right */}
        <div className="grid grid-cols-2 gap-20 items-center">
          <div className="rounded-2xl border border-border shadow-[0px_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
            <Image
              src="/images/agnet-log.png"
              alt="AI research agent browsing company pages"
              width={640}
              height={480}
              className="w-full h-auto block"
            />
          </div>

          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent-muted mb-6">
              <span className="text-xs font-medium text-accent tracking-wide">
                RESEARCH AGENT
              </span>
            </div>
            <h2 className="text-[32px] font-semibold text-text-primary mb-5 leading-tight">
              Apply With More Confidence,
              <br />
              Every Time
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-8">
              JobPilot&apos;s research agent browses the company&apos;s actual website and blog,
              then synthesizes everything into a briefing designed specifically for
              your background and the role you&apos;re applying to.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckIcon />
                <p className="text-sm font-medium text-text-primary">
                  Company overview, tech stack, and culture
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <p className="text-sm font-medium text-text-primary">
                  Your edge — skills matched to this specific role
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <p className="text-sm font-medium text-text-primary">
                  Smart interview questions that show real research
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <p className="text-sm font-medium text-text-primary">
                  Gap strategy — how to frame missing skills honestly
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
