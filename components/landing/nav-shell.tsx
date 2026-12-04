"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, FileSearch, Mail, LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/sample-report", label: "Sample report" },
  { href: "/#faq", label: "FAQ" },
  { href: "/cover-letter", label: "Cover letter" },
];

const appLinks = [
  { href: "/analyze", label: "Analyze", icon: FileSearch },
  { href: "/cover-letter", label: "Cover letter", icon: Mail },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

type NavUser = { name?: string | null; image?: string | null } | null;

/** Closes a popover on Escape or a click outside `ref`. */
function useDismiss(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, close, ref]);
}

function Avatar({ user, size = 32 }: { user: NonNullable<NavUser>; size?: number }) {
  if (user.image) {
    return <Image src={user.image} alt="" width={size} height={size} className="rounded-full" />;
  }
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
    >
      {(user.name ?? "?").charAt(0).toUpperCase()}
    </span>
  );
}

function AccountMenu({ user, logoutForm }: { user: NonNullable<NavUser>; logoutForm: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };
  useDismiss(open, close, ref);

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Account menu for ${user.name ?? "your account"}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 items-center gap-1 rounded-full pl-1 pr-2 transition hover:bg-foreground/5"
      >
        <Avatar user={user} />
        <ChevronDown aria-hidden className={cn("h-4 w-4 text-muted transition", open && "rotate-180")} />
      </button>
      {open && (
        <div
          id={id}
          className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-border bg-card p-1.5 shadow-xl shadow-black/5"
        >
          {user.name && <p className="truncate px-3 pb-2 pt-1.5 text-xs text-muted">Signed in as {user.name}</p>}
          <ul>
            {appLinks.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm hover:bg-foreground/5"
                >
                  <Icon aria-hidden className="h-4 w-4 text-muted" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-border pt-1 [&_button]:w-full [&_button]:rounded-xl [&_button]:px-3 [&_button]:py-2.5 [&_button]:text-left [&_button]:text-sm [&_button:hover]:bg-foreground/5">
            {logoutForm}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Client shell for the sticky navbar: transparent at the top of the page,
 * blurred background and border once scrolled. Holds the mobile menu.
 */
export function NavShell({ user, logoutForm }: { user: NavUser; logoutForm: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();
  useDismiss(mobileOpen, () => setMobileOpen(false), headerRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || mobileOpen;
  const links = user ? [...navLinks, { href: "/dashboard", label: "Dashboard" }] : navLinks;

  return (
    <header
      ref={headerRef}
      className={cn(
        "print:hidden sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        solid ? "border-border bg-background/75 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="ResumeAI home" className="-m-1 rounded-lg p-1">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-lg px-3 py-2 text-sm text-muted transition hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          {user ? (
            <AccountMenu user={user} logoutForm={logoutForm} />
          ) : (
            <Link href="/login" className={buttonVariants({ size: "sm" })}>
              Log in
            </Link>
          )}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-foreground hover:bg-foreground/5 lg:hidden"
          >
            {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id={menuId} className="border-t border-border px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-2 py-3 text-base font-medium hover:bg-foreground/5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
            <span className="text-sm text-muted">Theme</span>
            <ThemeToggle size="lg" />
          </div>
        </div>
      )}
    </header>
  );
}
