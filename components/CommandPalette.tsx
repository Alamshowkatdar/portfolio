"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Command,
  Copy,
  Github,
  Home,
  Layers,
  Mail,
  Search,
  SunMoon,
  Terminal,
} from "lucide-react";
import { data, projects } from "@/lib/github";
import { site } from "@/lib/site";

type Cmd = {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: React.ReactNode;
  keywords?: string;
  run: () => void;
};

function go(hash: string) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  else window.location.hash = hash;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(() => {
    const nav: Cmd[] = [
      { id: "nav-home", label: "Home", group: "Go to", hint: "Top", icon: <Home className="h-4 w-4" />, run: () => { window.scrollTo({ top: 0, behavior: "smooth" }); setOpen(false); } },
      { id: "nav-about", label: "About & stats", group: "Go to", hint: "#about", icon: <Layers className="h-4 w-4" />, run: () => { go("#about"); setOpen(false); } },
      { id: "nav-work", label: "Selected work", group: "Go to", hint: "#work", icon: <Terminal className="h-4 w-4" />, run: () => { go("#work"); setOpen(false); } },
      { id: "nav-stack", label: "Stack & principles", group: "Go to", hint: "#stack", icon: <Layers className="h-4 w-4" />, run: () => { go("#stack"); setOpen(false); } },
      { id: "nav-faq", label: "FAQ", group: "Go to", hint: "#faq", icon: <Search className="h-4 w-4" />, run: () => { go("#faq"); setOpen(false); } },
      { id: "nav-contact", label: "Contact", group: "Go to", hint: "#contact", icon: <Mail className="h-4 w-4" />, run: () => { go("#contact"); setOpen(false); } },
    ];

    const repos: Cmd[] = projects.map((repo) => ({
      id: `repo-${repo.name}`,
      label: repo.name,
      group: "Projects",
      hint: repo.language ?? "repo",
      keywords: `${repo.description ?? ""} ${repo.topics.join(" ")} ${repo.language ?? ""}`,
      icon: (
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: repo.language === "Kotlin" ? "#a97bff" : repo.language === "Rust" ? "#dea584" : "#6ee7ff" }}
        />
      ),
      run: () => { window.open(repo.url, "_blank", "noopener,noreferrer"); setOpen(false); },
    }));

    const elsewhere: Cmd[] = [
      { id: "link-github", label: "GitHub profile", group: "Elsewhere", hint: "@" + site.githubUser, icon: <Github className="h-4 w-4" />, run: () => { window.open(site.github, "_blank", "noopener,noreferrer"); setOpen(false); } },
      { id: "link-blog", label: "lemoGamePad site", group: "Elsewhere", hint: "Docs", icon: <ArrowUpRight className="h-4 w-4" />, run: () => { window.open(site.blog, "_blank", "noopener,noreferrer"); setOpen(false); } },
    ];

    const actions: Cmd[] = [
      {
        id: "action-theme",
        label: "Toggle theme",
        group: "Actions",
        hint: "Light / dark",
        keywords: "dark light appearance color",
        icon: <SunMoon className="h-4 w-4" />,
        run: () => {
          const isLight = document.documentElement.classList.toggle("light");
          try { localStorage.setItem("theme", isLight ? "light" : "dark"); } catch { /* noop */ }
          setOpen(false);
        },
      },
      {
        id: "action-copy",
        label: "Copy page link",
        group: "Actions",
        hint: "Clipboard",
        keywords: "share url",
        icon: <Copy className="h-4 w-4" />,
        run: () => { navigator.clipboard?.writeText(window.location.href); setOpen(false); },
      },
    ];

    return [...nav, ...repos, ...elsewhere, ...actions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const isK = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      const typing =
        event.target instanceof HTMLElement &&
        (event.target.tagName === "INPUT" ||
          event.target.tagName === "TEXTAREA" ||
          event.target.isContentEditable);

      if (isK) {
        event.preventDefault();
        setOpen((v) => !v);
      } else if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "/" && !typing && !open) {
        event.preventDefault();
        setOpen(true);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`cmd-item-${active}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function onInputKey(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[active]?.run();
    }
  }

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line/15 bg-[rgb(var(--bg))]/95 shadow-2xl shadow-black/50">
        <div className="flex items-center gap-3 border-b border-line/10 px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Jump to a project, section or action…"
            className="h-14 w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted/70"
          />
          <kbd className="hidden shrink-0 rounded border border-line/15 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            esc
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted">
              Nothing matches “{query}”.
            </p>
          )}

          {filtered.map((cmd, index) => {
            const showGroup =
              index === 0 || filtered[index - 1]?.group !== cmd.group;
            return (
              <div key={cmd.id}>
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
                    {cmd.group}
                  </p>
                )}
                <button
                  id={`cmd-item-${index}`}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={cmd.run}
                  className={
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors " +
                    (index === active
                      ? "bg-accent/10 text-fg"
                      : "text-fg/80 hover:bg-surface/[0.06]")
                  }
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center text-muted">
                    {cmd.icon}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{cmd.label}</span>
                  {cmd.hint && (
                    <span className="shrink-0 font-mono text-[10px] text-muted/70">
                      {cmd.hint}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-line/10 px-4 py-2.5 font-mono text-[10px] text-muted/70">
          <span className="flex items-center gap-1.5">
            <Command className="h-3 w-3" /> K to toggle
          </span>
          <span className="flex items-center gap-3">
            <span>↑↓ move</span>
            <span>↵ open</span>
            <span>{data.repos.length} repos indexed</span>
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
