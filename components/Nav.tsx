"use client";

import { useEffect, useState } from "react";
import { Command, Github, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 " +
        (scrolled
          ? "border-b border-line/10 bg-[rgb(var(--bg))]/80 backdrop-blur-xl"
          : "border-b border-transparent")
      }
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-sm font-bold text-bg">
            {site.initials}
            <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
            {site.name}
            <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-muted">
              / portfolio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command"))}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-line/15 bg-surface/[0.04] px-3 text-xs text-muted transition-colors hover:border-line/30 hover:text-fg"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line/15 px-1 py-0.5 font-mono text-[9px] sm:inline">
              ⌘K
            </kbd>
          </button>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-line/15 bg-surface/[0.04] text-muted transition-colors hover:text-fg sm:inline-flex"
          >
            <Github className="h-4 w-4" />
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/15 bg-surface/[0.04] text-muted md:hidden"
          >
            {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-line/10 bg-[rgb(var(--bg))]/95 backdrop-blur-xl md:hidden">
          <nav className="container-page flex flex-col py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenu(false)}
                className="rounded-lg px-2 py-3 text-sm text-muted hover:bg-surface/[0.05] hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-accent via-accent2 to-violet transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
}
