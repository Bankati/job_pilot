import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Find Jobs", href: "/find-jobs" },
  { label: "Profile", href: "/profile" },
];

export function Navbar() {
  return (
    <header className="w-full bg-surface border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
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

        <nav className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-dark hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="px-4 py-2 bg-overlay-dark text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          Start for free
        </Link>
      </div>
    </header>
  );
}
