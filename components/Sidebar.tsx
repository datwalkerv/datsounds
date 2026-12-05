"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { Logo } from "@/components/Logo";
import {
  Home,
  TrendingUp,
  Headphones,
  Zap,
  AudioWaveform,
  Github,
  Heart,
  DollarSign,
  FileText,
  Download,
} from "lucide-react";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/popular", label: "Popular", icon: TrendingUp },
  { href: "/lofi", label: "Lofi", icon: Headphones },
  { href: "/trap", label: "Trap", icon: Zap },
  { href: "/sfx", label: "SFX", icon: AudioWaveform },
];
const LIBRARY = [
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/downloaded", label: "Downloaded", icon: Download },
];

export function Sidebar() {
  const pathname = usePathname();

  const item = ({ href, label, icon: Icon }: (typeof NAV)[number]) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        className={cn(
          "relative flex h-8 items-center gap-2.5 rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground",
          active && "font-medium text-foreground"
        )}
      >
        {active && (
          // Shared layoutId: the pill slides between items instead of jumping.
          <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-md bg-accent shadow-card" />
        )}
        <Icon className="relative size-4 shrink-0" />
        <span className="relative">{label}</span>
      </Link>
    );
  };

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r bg-sidebar">
      <Link href="/" className="flex h-14 items-center gap-2 px-4">
        <Logo />
        <span className="text-[15px] font-semibold tracking-tight">datsounds</span>
      </Link>

      <nav className="flex flex-col gap-0.5 px-2 pt-2">{NAV.map(item)}</nav>
      <div className="mx-4 my-3 border-t" />
      <nav className="flex flex-col gap-0.5 px-2">{LIBRARY.map(item)}</nav>

      <footer className="mt-auto space-y-2 border-t p-4 text-xs text-muted-foreground">
        <p className="flex items-center gap-1">
          Made w <Heart className="size-2.5 fill-current" /> by{" "}
          <a
            href="https://github.com/datwalkerv"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:underline"
          >
            datwalkerv
          </a>
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
          <Link href="/disclaimer" className="flex items-center gap-1 transition-colors hover:text-foreground">
            <FileText className="size-2.5" /> Disclaimer
          </Link>
          <a
            href="https://revolut.me/balagbalint/pocket/4wmvhlFQAI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <DollarSign className="size-2.5" /> Donate
          </a>
          <a
            href="https://github.com/datwalkerv/datsounds"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <Github className="size-2.5" /> GitHub
          </a>
        </div>
      </footer>
    </aside>
  );
}
