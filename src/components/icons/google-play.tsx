import { cn } from "@/lib/utils";

/** Google Play mark (glyph only). */
export function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={cn(className)}
    >
      <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199 2.302 2.301a1 1 0 0 1 0 1.382l-2.303 2.304-2.647-2.647 2.648-2.34zM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634z" />
    </svg>
  );
}
