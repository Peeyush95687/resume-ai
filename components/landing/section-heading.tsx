import { cn } from "@/lib/utils";
import { Reveal } from "@/components/landing/reveal";

/** Eyebrow + h2 + intro used at the top of each landing section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance"
      >
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{children}</p>}
    </Reveal>
  );
}
