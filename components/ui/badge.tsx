import { cn } from "@/lib/utils";

/** Small pill label with an accent dot. */
export function Badge({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}
