import { ArrowUp, Github, Globe2, Mail } from "lucide-react";
import { LiveClock } from "@/components/LiveClock";
import { Reveal } from "@/components/Reveal";
import { data } from "@/lib/github";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getUTCFullYear();
  const refreshed = new Date(data.generatedAt).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section
      id="contact"
      className="container-page scroll-mt-24 pb-10 pt-16 sm:pt-24"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl border border-line/10 bg-surface/[0.03] p-8 sm:p-12">
          <div
            className="pointer-events-none absolute inset-0 grid-lines opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              05 — Contact
            </p>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">that shouldn&apos;t work.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              If you have a phone, a PC and an unreasonable expectation about
              what they should do together — that is exactly my kind of project.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Github className="h-4 w-4" />
                github.com/{site.githubUser}
              </a>
              <a
                href={site.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Globe2 className="h-4 w-4" />
                lemoGamePad
              </a>
              {site.email && (
                <a href={`mailto:${site.email}`} className="btn btn-ghost">
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line/10 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>Next.js + Tailwind</span>
              <span className="hidden text-muted/40 sm:inline">/</span>
              <span>Hosted on Vercel</span>
              <span className="hidden text-muted/40 sm:inline">/</span>
              <span>GitHub data · {refreshed}</span>
              <span className="ml-auto">
                <LiveClock />
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 pb-2 text-xs text-muted sm:flex-row">
        <p>
          © {year} {site.name}. Built in public.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            GitHub
          </a>
          <a href="#work" className="link-underline">
            Work
          </a>
          <a href="#top" className="inline-flex items-center gap-1 link-underline">
            Back to top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
