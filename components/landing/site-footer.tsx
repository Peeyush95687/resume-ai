import Link from "next/link";
import { Logo } from "@/components/landing/logo";

const product = [
  { href: "/analyze", label: "Analyze" },
  { href: "/cover-letter", label: "Cover letter" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/sample-report", label: "Sample report" },
  { href: "https://myr.jeetgr.dev/", label: "Resume builder" },
];

const about = [
  { href: "/#privacy", label: "Privacy" },
  { href: "/#faq", label: "FAQ" },
  { href: "https://github.com/Peeyush95687/resume-ai", label: "GitHub" },
];

const linkClass = "text-sm text-muted transition hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="print:hidden border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-8">
        <div>
          <Link href="/" aria-label="ResumeAI home" className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            A free AI resume analyzer: score, ATS check, job match, rewrites and cover letters.
          </p>
        </div>
        <nav aria-label="Product">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Product</p>
          <ul className="mt-4 space-y-3">
            {product.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="About">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">About</p>
          <ul className="mt-4 space-y-3">
            {about.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Built by{" "}
            <a href="https://peeyush-dev.netlify.app/" className="font-medium text-foreground underline-offset-4 hover:underline">
              Peeyush Budhlakoti
            </a>
          </p>
          <p>Next.js · TypeScript · Prisma · open LLMs</p>
        </div>
      </div>
    </footer>
  );
}
