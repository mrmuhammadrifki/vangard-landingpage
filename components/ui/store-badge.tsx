import Link from "next/link";
import { Apple } from "lucide-react";
import { cn } from "@/lib/cn";

function PlayStoreGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path d="M4.5 2.75a1 1 0 0 0-.5.87v16.76a1 1 0 0 0 .5.87l9.9-9.25-9.9-9.25Z" fill="#00D9FF" />
      <path d="M14.4 11.5 4.5 21.25a1 1 0 0 0 1.06.15l11.02-6.26-2.18-3.64Z" fill="#00F076" />
      <path d="M14.4 11.5l2.18-3.64L5.56 1.6a1 1 0 0 0-1.06.15L14.4 11.5Z" fill="#FF3A44" />
      <path d="M16.58 7.86 20.5 10.1a1 1 0 0 1 0 1.8l-3.92 2.24-2.18-3.14 2.18-3.14Z" fill="#FFCA28" />
    </svg>
  );
}

interface StoreBadgeProps {
  href: string;
  store: "playstore" | "appstore";
  className?: string;
}

const copy = {
  playstore: { eyebrow: "GET IT ON", name: "Google Play" },
  appstore: { eyebrow: "Download on the", name: "App Store" },
};

export function StoreBadge({ href, store, className }: StoreBadgeProps) {
  const { eyebrow, name } = copy[store];

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-14 items-center gap-3 rounded-xl border border-white/20 bg-black px-4 text-white transition-colors hover:bg-neutral-800",
        className
      )}
    >
      {store === "playstore" ? (
        <PlayStoreGlyph />
      ) : (
        <Apple className="h-7 w-7 fill-white" />
      )}
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] uppercase tracking-wide text-white/70">
          {eyebrow}
        </span>
        <span className="text-base font-semibold">{name}</span>
      </span>
    </Link>
  );
}
