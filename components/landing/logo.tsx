import { cn } from "@/lib/utils";

/**
 * ResumeAI mark: a page with a folded corner, a score arc wrapping it,
 * and two text lines. Uses currentColor for the tile so it follows the accent.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("h-8 w-8", className)}>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M11 8.5h7l4 4V23a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 .5-.5Z"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M18 8.5v4h4" fill="none" stroke="var(--primary-foreground)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M13.5 16h5M13.5 19.5h3" stroke="var(--primary-foreground)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="text-primary" />
      <span className="font-display text-[17px] font-semibold tracking-tight">
        Resume<span className="text-primary">AI</span>
      </span>
    </span>
  );
}
