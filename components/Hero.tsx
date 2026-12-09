import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Smartphone,
  Wifi,
} from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { ParticleSphere } from "@/components/ParticleSphere";
import { Reveal } from "@/components/Reveal";
import { totals } from "@/lib/github";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines" />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6">
        <div>
          <Reveal>
            <span className="pill">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Open source · local-first
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.1rem]">
              I turn Android phones into{" "}
              <span className="text-gradient">
                tools they were never meant to be.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {site.intro}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted/80">
              Alam Showkat · Alamshowkatdar
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                See the work
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line/10 pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Public repos
                </dt>
                <dd className="mt-1 font-display text-2xl text-fg">
                  <CountUp value={totals.repos} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Contributions
                </dt>
                <dd className="mt-1 font-display text-2xl text-fg">
                  <CountUp value={totals.contributions} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Stars earned
                </dt>
                <dd className="mt-1 font-display text-2xl text-fg">
                  <CountUp value={totals.stars} />
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[16%] rounded-full bg-accent/[0.07] blur-3xl" />
            <div className="absolute inset-[7%] animate-spin-slow rounded-full border border-line/[0.07]" />
            <div className="absolute inset-[16%] rounded-full border border-dashed border-line/[0.09]" />

            <ParticleSphere className="absolute inset-0 h-full w-full" />

            <div className="absolute right-0 top-[13%] flex animate-float items-center gap-2 rounded-full border border-line/15 bg-[rgb(var(--bg))]/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted backdrop-blur-md">
              <Wifi className="h-3 w-3 text-accent" />
              Wi-Fi · BT · USB
            </div>
            <div
              className="absolute bottom-[16%] left-0 flex animate-float items-center gap-2 rounded-full border border-line/15 bg-[rgb(var(--bg))]/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted backdrop-blur-md"
              style={{ animationDelay: "1.2s" }}
            >
              <Smartphone className="h-3 w-3 text-accent2" />
              8 phones · 1 PC
            </div>
            <div
              className="absolute bottom-[4%] right-[6%] hidden animate-float items-center gap-2 rounded-full border border-line/15 bg-[rgb(var(--bg))]/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted backdrop-blur-md sm:flex"
              style={{ animationDelay: "2.4s" }}
            >
              Kotlin + Rust
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
