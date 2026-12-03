"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import {
  ArrowUpRight,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";
import { timeAgo, type Repo } from "@/lib/github";
import { site } from "@/lib/site";

type Project = Repo & {
  blurb?: string;
  tag?: string;
  accent?: string;
  wide?: boolean;
};

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      if (!project.language) continue;
      counts.set(project.language, (counts.get(project.language) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.language === filter),
    [filter, projects],
  );

  return (
    <section id="work" className="container-page scroll-mt-24 py-16 sm:py-24">
      <SectionHeader
        eyebrow="02 — Selected work"
        title="Small tools with sharp edges."
        description="Pulled straight from GitHub. Each one solves a specific annoyance — pairing, transferring, billing, or getting a 2003 classic onto a phone."
        right={
          <a
            href={`${site.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost shrink-0"
          >
            <Github className="h-4 w-4" />
            All repositories
          </a>
        }
      />

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {["All", ...languages].map((language) => {
          const count =
            language === "All"
              ? projects.length
              : projects.filter((p) => p.language === language).length;
          const active = filter === language;
          return (
            <button
              key={language}
              type="button"
              onClick={() => setFilter(language)}
              className={clsx(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                active
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-line/10 text-muted hover:border-line/25 hover:text-fg",
              )}
            >
              {language}
              <span className={active ? "text-accent/60" : "text-muted/50"}>
                {count}
              </span>
            </button>
          );
        })}
        <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted/60 sm:block">
          {visible.length} shown
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visible.map((project) => {
          const accent = project.accent ?? "rgb(var(--accent))";
          return (
            <SpotlightCard
              key={project.name}
              className={clsx(
                "group flex min-h-[250px] flex-col p-6",
                project.wide && "sm:col-span-2",
              )}
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[0.18] blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                style={{ background: accent }}
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span
                  className="inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{
                    color: accent,
                    borderColor: `color-mix(in srgb, ${accent} 35%, transparent)`,
                    background: `color-mix(in srgb, ${accent} 8%, transparent)`,
                  }}
                >
                  {project.tag ?? project.language ?? "project"}
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} on GitHub`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:border-line/30 hover:text-fg group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <h3
                className={clsx(
                  "relative mt-5 font-display font-semibold leading-tight tracking-tight",
                  project.wide ? "text-2xl sm:text-3xl" : "text-xl",
                )}
              >
                {project.name}
              </h3>
              <p className="relative mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {project.blurb ?? project.description ?? "A project on GitHub."}
              </p>

              {project.topics.length > 0 && (
                <div className="relative mt-4 flex flex-wrap gap-1.5">
                  {project.topics.slice(0, 4).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-line/10 bg-surface/[0.04] px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {project.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        background:
                          project.language === "Kotlin"
                            ? "#a97bff"
                            : project.language === "Rust"
                              ? "#dea584"
                              : "#6ee7ff",
                      }}
                    />
                    {project.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  {project.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3 w-3" />
                  {project.forks}
                </span>
                <span
                  className="ml-auto text-muted/60"
                  suppressHydrationWarning
                >
                  {timeAgo(project.updatedAt)}
                </span>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
