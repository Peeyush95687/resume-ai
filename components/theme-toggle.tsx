"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

/** true in the browser, false during server rendering */
const useMounted = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

/** Light / Dark / System switch for the navbar. */
export function ThemeToggle({ size = "sm" }: { size?: "sm" | "lg" }) {
  const { theme, setTheme } = useTheme();
  // The saved theme is only known in the browser, so render a neutral
  // placeholder on the server to avoid a hydration mismatch.
  const mounted = useMounted();

  return (
    <div role="radiogroup" aria-label="Theme" className="flex rounded-lg border border-border bg-card p-0.5">
      {options.map(({ value, label, icon: Icon }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={`flex items-center justify-center rounded-md transition ${size === "lg" ? "h-11 w-11" : "h-7 w-7"} ${
              active ? "bg-primary-soft text-primary" : "text-muted hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}
