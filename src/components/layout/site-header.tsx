"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import * as React from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Primary founder-facing nav — Gallery/Blog live in the mobile sheet + footer */
const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/tools", label: "Tools" },
] as const;

const moreNav = [
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
] as const;

function NavLinks({
  className,
  onNavigate,
  orientation = "row",
  items = nav,
}: {
  className?: string;
  onNavigate?: () => void;
  orientation?: "row" | "column";
  items?: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();
  return (
    <nav
      className={cn(
        "flex gap-1",
        orientation === "row" ? "flex-row items-center" : "flex-col items-stretch",
        className,
      )}
    >
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative px-3 py-2 text-sm font-semibold transition-[color,background-color] duration-300 ease-out",
              orientation === "row" ? "pb-2.5 pt-2" : "rounded-lg",
              orientation === "column" && "w-full pb-2.5",
              !active && "rounded-md hover:bg-muted/45 hover:text-foreground dark:hover:bg-white/[0.05]",
              active &&
                cn(
                  "font-semibold text-primary",
                  "drop-shadow-[0_0_18px_color-mix(in_oklab,var(--color-primary)_28%,transparent)]",
                  orientation === "row" &&
                    "after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-transparent after:via-primary after:to-cyan-400 after:opacity-95 after:shadow-[0_0_10px_color-mix(in_oklab,var(--color-primary)_45%,transparent)]",
                  orientation === "column" &&
                    "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-primary after:to-transparent",
                ),
              !active && "text-muted-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Hide bar when scrolling down, show when scrolling up (past a small threshold).
 * Near top of page the bar always stays visible. Paused while mobile menu is open.
 */
function useHeaderScrollReveal(freeze: boolean) {
  const [visible, setVisible] = React.useState(true);
  const lastY = React.useRef(0);
  const frame = React.useRef(0);

  React.useEffect(() => {
    if (freeze) {
      setVisible(true);
      return;
    }

    const TOP_ALWAYS_VISIBLE = 32;
    const DELTA = 8;

    const tick = () => {
      frame.current = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const prev = lastY.current;
      const dy = y - prev;

      if (y <= TOP_ALWAYS_VISIBLE) {
        setVisible(true);
      } else if (dy > DELTA) {
        setVisible(false);
      } else if (dy < -DELTA) {
        setVisible(true);
      }

      lastY.current = y;
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(tick);
    };

    lastY.current = window.scrollY || document.documentElement.scrollTop || 0;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [freeze]);

  return visible;
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const headerVisible = useHeaderScrollReveal(mobileOpen);

  return (
    <header
      className={cn(
        "chrome-blur chrome-hairline fixed inset-x-0 top-0 z-50 w-full transform-gpu will-change-transform",
        "transition-[opacity,transform] duration-[650ms] ease-in-out",
        "motion-reduce:transition-opacity motion-reduce:duration-500 motion-reduce:ease-in-out",
        headerVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0 motion-reduce:translate-y-0",
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 font-bold tracking-tight"
        >
          <span className="inline-flex size-2 shrink-0 rounded-full bg-primary/90 ring-2 ring-primary/20" />
          <span className="flex min-w-0 flex-col gap-0 leading-tight sm:flex-row sm:items-baseline sm:gap-2">
            <span className="truncate text-foreground transition-colors group-hover:text-primary">
              {siteConfig.name}
            </span>
            <span className="hidden max-w-[min(14rem,42vw)] text-pretty font-mono text-[10px] font-semibold leading-snug tracking-wide text-primary sm:inline sm:text-[11px] md:max-w-[18rem] lg:max-w-[22rem]">
              {siteConfig.navTagline}
            </span>
          </span>
        </Link>

        <a
          href={siteConfig.links.tgtLinks}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "hidden min-w-0 max-w-[min(16rem,32vw)] items-center gap-2 rounded-full",
            "bg-muted/50 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-tight text-foreground",
            "ring-1 ring-border/60 transition-colors hover:bg-muted hover:ring-primary/30 md:inline-flex",
          )}
          aria-label="Open my TGT Links"
        >
          <img
            src="/tgt-links-logo.svg"
            alt=""
            width={16}
            height={16}
            className="size-4 shrink-0 rounded-[4px]"
          />
          <span className="truncate">{siteConfig.links.tgtLinksLabel}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <NavLinks className="mr-2" />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "rounded-full",
              )}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,320px)]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-6">
                <NavLinks
                  orientation="column"
                  className="gap-2"
                  onNavigate={() => setMobileOpen(false)}
                />
                <a
                  href={siteConfig.links.tgtLinks}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mx-1 inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-semibold text-foreground ring-1 ring-border/60 hover:bg-muted/45"
                >
                  <img
                    src="/tgt-links-logo.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="size-[18px] shrink-0 rounded-[4px]"
                  />
                  {siteConfig.links.tgtLinksLabel}
                </a>
                <div>
                  <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    More
                  </p>
                  <NavLinks
                    items={moreNav}
                    orientation="column"
                    className="mt-2 gap-2"
                    onNavigate={() => setMobileOpen(false)}
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
