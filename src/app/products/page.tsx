import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, Globe, Link2 } from "lucide-react";

import { AppStoreIcon } from "@/components/icons/app-store";
import { GooglePlayIcon } from "@/components/icons/google-play";
import { InstagramIcon } from "@/components/icons/instagram";
import { XIcon } from "@/components/icons/x";
import { InnerPageSurface } from "@/components/layout/inner-page-surface";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Shipped and shipping products — TGT (App, Links, Trove), Refraem, ClipVal, Triftly, and more.",
};

type Product = {
  name: string;
  description: string;
  tags?: readonly string[];
  /** Optional product mark shown on the card */
  logo?: string;
  /** Label next to globe icon */
  website?: string;
  /** Destination URL for the website row (omit row link if missing) */
  websiteUrl?: string;
  /** Extra link rows (short links, profiles, etc.) */
  moreLinks?: readonly { label: string; href: string }[];
  /** Handle without @ */
  instagram?: string;
  /** Override Instagram URL; defaults to instagram.com/{handle} when linked */
  instagramUrl?: string;
  /** Show Instagram row using handle, but no link yet */
  instagramSoon?: boolean;
  /** Handle without @ */
  x?: string;
  /** Override X URL; defaults to x.com/{handle} when linked */
  xUrl?: string;
  /** Row label (default: App Store) */
  appStore?: string;
  /** iOS App Store product URL */
  appStoreUrl?: string;
  /** Row label (default: Google Play) */
  playStore?: string;
  /** Google Play product URL */
  playStoreUrl?: string;
  /** Row label (default: Download) */
  download?: string;
  /** Direct download URL */
  downloadUrl?: string;
  /** No live links yet — show as in progress */
  comingSoon?: boolean;
};

/** Featured brand: TGT ecosystem on one identity */
const tgtBrand = {
  name: "TGT",
  tagline: "Coaching, link-in-bio, and paid content — one TGT account.",
  logo: "/tgt-logo.png",
  instagram: "tgt.hongkong",
  instagramUrl: "https://www.instagram.com/tgt.hongkong/",
} as const;

const tgtProducts: Product[] = [
  {
    name: "TGT App",
    logo: "/tgt-app-logo.png",
    description:
      "Programs, sessions, attendance, and payments for coaches and students. Snap a meal photo for an AI calorie estimate.",
    website: "tgt.gg",
    websiteUrl: "https://tgt.gg",
    appStoreUrl:
      "https://apps.apple.com/us/app/tgt-fitness-coaching/id6781726701",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=gg.tgt.app2",
    tags: ["fitness coaching", "iOS", "Android"],
  },
  {
    name: "TGT Links",
    logo: "/tgt-links-logo.svg",
    description:
      "Your page at tgt-l.ink/@you — profile, links, and photo albums, ready to share anywhere.",
    website: "tgt-l.ink",
    websiteUrl: "https://tgt-l.ink",
    moreLinks: [
      { label: "tgt-l.ink/@wayne", href: "https://tgt-l.ink/@wayne" },
    ],
    tags: ["link-in-bio", "profile"],
  },
  {
    name: "Trove",
    logo: "/trove-logo.png",
    description:
      "Paid video and audio. Share a link, buyers pay once, then watch on the web or in the TGT app.",
    website: "trove.tgt.gg",
    websiteUrl: "https://trove.tgt.gg",
    tags: ["storefront", "paid content"],
  },
];

/** More section — highest importance first */
const products: Product[] = [
  {
    name: "Refraem",
    logo: "/refraem-logo.png",
    description:
      "Window layout and screen capture for Mac. Snap a window, grab the screen, then mark it up.",
    website: "yky.app/refraem",
    websiteUrl: "https://www.yky.app/refraem",
    download: "Download for Mac",
    downloadUrl: "https://www.yky.app/downloads/Refraem-0.2.69-macOS.dmg",
    tags: ["macOS", "window layout", "screenshot"],
  },
  {
    name: "ClipVal",
    logo: "/clipval-logo.png",
    description:
      "Store once, tap once, paste anywhere — a private one-tap vault for values you copy all the time.",
    website: "clipval.app",
    websiteUrl: "https://clipval.app",
    appStoreUrl: "https://apps.apple.com/app/id6794786428",
    tags: ["clipboard", "privacy", "iOS"],
  },
  {
    name: "Triftly",
    logo: "/triftly-logo.png",
    description:
      "Plan days with buddies, stay in sync on the road, and split expenses fairly. One trip, one shared world.",
    website: "triftly.app",
    websiteUrl: "https://www.triftly.app",
    appStoreUrl:
      "https://apps.apple.com/us/app/triftly-plan-spend-share/id6759971780",
    tags: ["travel", "explore", "plan", "spend", "share", "iOS"],
  },
  {
    name: "LiD",
    logo: "/lid-logo.png",
    description:
      "One letter between two people. Their face as they open it. Then it's gone.",
    website: "yky.app/lid",
    websiteUrl: "https://www.yky.app/lid",
    tags: ["letter", "iOS"],
  },
  {
    name: "Soccer Terminal",
    logo: "/soccer-terminal-logo.png",
    description:
      "Live and upcoming football on a global map — league coverage and match monitoring when you need it.",
    website: "soccer-terminal.app",
    websiteUrl: "https://www.soccer-terminal.app",
    tags: ["football", "live scores"],
  },
  {
    name: "F1 Terminal",
    logo: "/f1-terminal-logo.png",
    description:
      "Live and upcoming Grand Prix on a global map — circuit markers, season calendar, and championship standings.",
    website: "f1-terminal.vercel.app",
    websiteUrl: "https://f1-terminal.vercel.app",
    tags: ["F1", "live scores"],
  },
  {
    name: "Depozio",
    logo: "/depozio-logo.png",
    description:
      "Log deposits and expenses by category, follow savings goals, and quick-add from the iPhone home screen.",
    website: "depozio.app",
    websiteUrl: "https://www.depozio.app/en",
    appStoreUrl:
      "https://apps.apple.com/us/app/depozio/id6755875871",
    tags: ["personal finance", "iOS"],
  },
  {
    name: "Ordercoon",
    description:
      "Food ordering and smart POS — menus, tickets, and service flow in one stack.",
    instagram: "ordercoon",
    tags: ["food ordering", "smart POS"],
  },
];

const cardClass =
  "rounded-2xl border-0 bg-muted/30 shadow-none ring-1 ring-border/50 transition-colors hover:bg-muted/45 hover:ring-primary/25 dark:bg-muted/20 dark:ring-white/[0.06]";

/** Bold monospace chip for domains and handles */
function QuoteBoldValue({ children }: { children: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2 py-1",
        "bg-muted/70 ring-1 ring-border/60 dark:bg-muted/40 dark:ring-white/[0.08]",
        "font-mono text-[13px] font-bold leading-none tracking-tight text-foreground",
        "transition-colors group-hover/row:bg-primary/[0.09] group-hover/row:ring-primary/25",
      )}
    >
      {children}
    </span>
  );
}

type PresenceRow = {
  key: string;
  icon: ReactNode;
  value: string;
  href?: string;
  soon?: boolean;
  ariaLabel: string;
};

function buildPresenceRows(product: Product): PresenceRow[] {
  const rows: PresenceRow[] = [];

  if (product.website) {
    rows.push({
      key: "website",
      icon: <Globe className="size-4 shrink-0 text-muted-foreground" aria-hidden />,
      value: product.website,
      href: product.websiteUrl,
      ariaLabel: product.websiteUrl
        ? `Open website ${product.website}`
        : `Website ${product.website}`,
    });
  }

  if (product.downloadUrl) {
    const label = product.download ?? "Download";
    rows.push({
      key: "download",
      icon: <Download className="size-4 shrink-0 text-muted-foreground" aria-hidden />,
      value: label,
      href: product.downloadUrl,
      ariaLabel: `${label} ${product.name}`,
    });
  }

  if (product.moreLinks) {
    for (const [i, link] of product.moreLinks.entries()) {
      rows.push({
        key: `more-${i}-${link.label}`,
        icon: <Link2 className="size-4 shrink-0 text-muted-foreground" aria-hidden />,
        value: link.label,
        href: link.href,
        ariaLabel: `Open ${link.label}`,
      });
    }
  }

  if (product.appStoreUrl) {
    const label = product.appStore ?? "App Store";
    rows.push({
      key: "app-store",
      icon: <AppStoreIcon className="size-4 shrink-0 text-muted-foreground" />,
      value: label,
      href: product.appStoreUrl,
      ariaLabel: `Open ${label} for ${product.name}`,
    });
  }

  if (product.playStoreUrl) {
    const label = product.playStore ?? "Google Play";
    rows.push({
      key: "play-store",
      icon: <GooglePlayIcon className="size-4 shrink-0 text-muted-foreground" />,
      value: label,
      href: product.playStoreUrl,
      ariaLabel: `Open ${label} for ${product.name}`,
    });
  }

  if (product.instagram) {
    const handle = `@${product.instagram.replace(/^@/, "")}`;
    const slug = product.instagram.replace(/^@/, "");
    const href =
      product.instagramSoon
        ? undefined
        : (product.instagramUrl ?? `https://www.instagram.com/${slug}/`);
    rows.push({
      key: "instagram",
      icon: <InstagramIcon className="size-4 shrink-0 text-muted-foreground" />,
      value: handle,
      href,
      soon: product.instagramSoon,
      ariaLabel: product.instagramSoon
        ? `Instagram ${handle}, coming soon`
        : `Open Instagram ${handle}`,
    });
  }

  if (product.x) {
    const handle = `@${product.x.replace(/^@/, "")}`;
    const slug = product.x.replace(/^@/, "");
    const href = product.xUrl ?? `https://x.com/${slug}`;
    rows.push({
      key: "x",
      icon: <XIcon className="size-4 shrink-0 text-muted-foreground" />,
      value: handle,
      href,
      ariaLabel: `Open X ${handle}`,
    });
  }

  return rows;
}

/** Shared grid: fixed icon column so labels align across linked vs non-linked rows. */
const presenceRowGrid =
  "grid w-full grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-x-2";

function PresenceRowIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center [&_svg]:size-4">
      {children}
    </span>
  );
}

function ProductPresenceRows({ product }: { product: Product }) {
  const rows = buildPresenceRows(product);
  if (rows.length === 0) return null;

  const rowPad = "-mx-2 rounded-lg px-2 py-1.5";

  return (
    <ul className="mt-3 list-none space-y-1 p-0">
      {rows.map((row) => (
        <li key={row.key} className="min-w-0">
          {row.href ? (
            <a
              href={row.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={row.ariaLabel}
              className={cn(
                presenceRowGrid,
                rowPad,
                "group/row outline-none",
                "transition-colors hover:bg-muted/55 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              )}
            >
              <PresenceRowIcon>{row.icon}</PresenceRowIcon>
              <span className="min-w-0 justify-self-start">
                <QuoteBoldValue>{row.value}</QuoteBoldValue>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 justify-self-end text-muted-foreground opacity-60 transition-opacity group-hover/row:opacity-100"
                aria-hidden
              />
            </a>
          ) : row.soon ? (
            <div
              className={cn(presenceRowGrid, rowPad)}
              aria-label={row.ariaLabel}
            >
              <PresenceRowIcon>{row.icon}</PresenceRowIcon>
              <span className="min-w-0 justify-self-start">
                <QuoteBoldValue>{row.value}</QuoteBoldValue>
              </span>
              <span className="justify-self-end rounded-md bg-muted/80 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-muted-foreground ring-1 ring-border/50 dark:bg-muted/50">
                Soon
              </span>
            </div>
          ) : (
            <div
              className={cn(
                "grid w-full grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-2",
                rowPad,
                "text-muted-foreground",
              )}
              aria-label={row.ariaLabel}
            >
              <PresenceRowIcon>{row.icon}</PresenceRowIcon>
              <span className="min-w-0 justify-self-start">
                <QuoteBoldValue>{row.value}</QuoteBoldValue>
              </span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function phraseToHashtag(phrase: string): string {
  const slug = phrase.trim().toLowerCase().replace(/\s+/g, "-");
  return `#${slug}`;
}

function ProductHashtags({ tags }: { tags?: readonly string[] }) {
  if (tags === undefined || tags.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Topics">
      {tags.map((tag) => (
        <li key={tag}>
          <span
            className={cn(
              "inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-tight",
              "bg-primary/10 text-primary ring-1 ring-primary/20",
              "dark:bg-primary/15 dark:ring-primary/25",
            )}
          >
            {phraseToHashtag(tag)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  return (
    <Card className={cn(cardClass, "h-full")}>
      <CardHeader className="gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            {p.logo ? (
              <div
                className={cn(
                  "relative size-9 shrink-0 overflow-hidden rounded-xl",
                  "bg-background/80 ring-1 ring-border/60",
                )}
              >
                {p.logo.endsWith(".svg") ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local SVG product marks
                  <img
                    src={p.logo}
                    alt=""
                    width={72}
                    height={72}
                    className="size-full object-cover"
                  />
                ) : (
                  <Image
                    src={p.logo}
                    alt=""
                    width={72}
                    height={72}
                    className="size-full object-cover"
                  />
                )}
              </div>
            ) : null}
            <CardTitle className="text-xl">{p.name}</CardTitle>
            {p.comingSoon ? (
              <span className="rounded-md bg-muted/80 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-muted-foreground ring-1 ring-border/50 dark:bg-muted/50">
                Building
              </span>
            ) : null}
          </div>
          <ProductPresenceRows product={p} />
        </div>
        <CardDescription className="text-base leading-relaxed">
          {p.description}
        </CardDescription>
        <ProductHashtags tags={p.tags} />
      </CardHeader>
    </Card>
  );
}

function ProductGrid({
  items,
  className,
}: {
  items: Product[];
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-5 sm:grid-cols-2 sm:gap-6", className)}>
      {items.map((p) => (
        <li key={p.name} className="min-w-0">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

function TgtFeaturedSection() {
  return (
    <section
      className="mx-auto mt-12 max-w-5xl"
      aria-labelledby="tgt-featured-heading"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Featured
      </p>

      <div
        className={cn(
          "mt-4 overflow-hidden rounded-3xl",
          "bg-gradient-to-br from-primary/[0.14] via-muted/40 to-cyan-500/[0.08]",
          "ring-1 ring-primary/20 dark:from-primary/20 dark:via-muted/25 dark:to-cyan-400/10 dark:ring-primary/25",
        )}
      >
        <div className="border-b border-border/50 px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <div
                  className={cn(
                    "relative size-12 shrink-0 overflow-hidden rounded-2xl sm:size-14",
                    "bg-background/80 shadow-sm ring-1 ring-border/60",
                  )}
                >
                  <Image
                    src={tgtBrand.logo}
                    alt={`${tgtBrand.name} logo`}
                    width={112}
                    height={112}
                    className="size-full object-cover"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    id="tgt-featured-heading"
                    className="text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    {tgtBrand.name}
                  </h2>
                  <p className="mt-1 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {tgtBrand.tagline}
                  </p>
                </div>
              </div>
            </div>
            <a
              href={tgtBrand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
                "bg-background/70 text-muted-foreground ring-1 ring-border/60",
                "transition-colors hover:text-foreground hover:ring-primary/30",
              )}
              aria-label={`Open Instagram @${tgtBrand.instagram}`}
            >
              <InstagramIcon className="size-3.5" />
              @{tgtBrand.instagram}
            </a>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <ProductGrid
            items={tgtProducts}
            className="sm:grid-cols-2 xl:grid-cols-3"
          />
        </div>
      </div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <InnerPageSurface>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Products
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Shipped &amp; shipping
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            I build and launch products that live on their own sites and
            channels.
          </p>
          <blockquote className="mx-auto mt-5 max-w-xl border-l-[3px] border-primary/30 py-0.5 pl-5 text-left text-pretty text-sm italic leading-relaxed text-muted-foreground/75 sm:text-[0.9375rem]">
            Follow a row below — brand story, mission &amp; values, and
            day-to-day updates live there.
          </blockquote>
        </header>

        <TgtFeaturedSection />

        <section className="mx-auto mt-14 max-w-5xl" aria-labelledby="more-heading">
          <h2
            id="more-heading"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
          >
            More
          </h2>
          <ProductGrid items={products} className="mt-4 xl:grid-cols-3" />
        </section>
      </div>
    </InnerPageSurface>
  );
}
