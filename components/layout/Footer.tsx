import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Find Jobs", href: "/find-jobs" },
  { label: "Profile", href: "/profile" },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-8 px-6">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(45deg, var(--color-accent) 0%, var(--color-accent-deepest) 100%)",
            }}
          >
            <Image src="/logo.png" alt="" width={18} height={18} />
          </div>
          <span className="text-sm font-bold text-text-darkest">jobpilot</span>
        </Link>

        <nav className="flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-text-muted">
          © 2025 JobPilot. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
