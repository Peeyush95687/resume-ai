"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Light / dark mode via next-themes.
 * - Adds a `dark` class to <html> (globals.css swaps the color variables on it)
 * - Defaults to the OS setting, remembers the user's choice in localStorage
 * - Runs a tiny script before paint, so there is no flash of the wrong theme
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
