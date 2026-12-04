import Image from "next/image";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Flame,
  FolderGit2,
  Github,
  Globe2,
  Star,
  Zap,
} from "lucide-react";
import { ContributionGraph } from "@/components/ContributionGraph";
import { CountUp } from "@/components/CountUp";
import { LanguageDonut } from "@/components/LanguageDonut";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  data,
  languageColor,
  repoByName,
  timeAgo,
  topLanguages,
  totals,
} from "@/lib/github";
import { site } from "@/lib/site";

const statBox =
  "flex flex-col gap-1 rounded-2xl border border-line/[0.07] bg-surface/[0.03] p-4";

function IdentityCard() {
  const user = data.user;
  return (
    <SpotlightCard className="flex h-full flex-col p-6">
      <div className="flex items-center gap-4">
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.name ?? user.login}
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl object-cover ring-1 ring-line/20"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 font-display text-xl text-accent">
            {site.initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-display text-lg leading-tight">
            {user.name ?? site.name}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">
            @{user.login}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">{site.about}</p>
      <p className="mt-3 text-xs leading-relaxed text-muted/80">{user.bio}</p>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-muted transition-colors hover:border-accent/40 hover:text-accent"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={site.blog}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="lemoGamePad website"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-muted transition-colors hover:border-accent/40 hover:text-accent"
        >
          <Globe2 className="h-4 w-4" />
        </a>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
          since{" "}
          {data.repos.length > 0
            ? new Date(
                Math.min(
                  ...data.repos.map((repo) =>
                    new Date(repo.createdAt).getTime(),
                  ),
                ),
              ).getUTCFullYear()
            : new Date().getUTCFullYear()}
        </span>
      </div>
    </SpotlightCard>
  );
}

function StatsCard() {
  const items = [
    {
      label: "Public repos",
      value: totals.repos,
      suffix: "",
      icon: <FolderGit2 className="h-4 w-4" />,
      accent: "text-accent",
    },
    {
      label: "Contributions",
      value: totals.contributions,
      suffix: "",
      icon: <Activity className="h-4 w-4" />,
      accent: "text-accent2",
    },
    {
      label: "Stars earned",
      value: totals.stars,
      suffix: "",
      icon: <Star className="h-4 w-4" />,
      accent: "text-violet",
    },
    {
      label: "Longest streak",
      value: data.stats.longestStreak,
      suffix: "d",
      icon: <Flame className="h-4 w-4" />,
      accent: "text-accent",
    },
  ];

  return (
    <SpotlightCard className="h-full p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base">GitHub, live-ish</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
          snapshot
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className={statBox}>
            <span className={item.accent}>{item.icon}</span>
            <span className="mt-2 font-display text-2xl leading-none">
              <CountUp value={item.value} suffix={item.suffix ?? ""} />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}

function ContributionCard() {
  return (
    <SpotlightCard className="h-full p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base">Contribution graph</h3>
          <p className="mt-1 text-xs text-muted">
            {totals.contributions} contributions in the last year
          </p>
        </div>
        <span className="pill border-accent/25 text-accent">
          <Flame className="h-3 w-3" />
          {data.stats.currentStreak}d streak
        </span>
      </div>
      <ContributionGraph />
    </SpotlightCard>
  );
}

function LanguagesCard() {
  return (
    <SpotlightCard className="flex h-full flex-col p-6">
      <h3 className="font-display text-base">Languages</h3>
      <div className="mt-6 flex items-center gap-5">
        <LanguageDonut languages={data.languages} />
        <ul className="min-w-0 flex-1 space-y-2.5">
          {topLanguages.map((language) => (
            <li key={language.name} className="flex items-center gap-2 text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: languageColor(language.name) }}
              />
              <span className="truncate text-fg/85">{language.name}</span>
              <span className="ml-auto font-mono text-[10px] text-muted">
                {language.count}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-auto pt-5 text-xs leading-relaxed text-muted">
        Kotlin for the product, Rust when the product needs to be fast.
      </p>
    </SpotlightCard>
  );
}

function NowCard() {
  const repo = repoByName.get("lemoGamePad-ultimate");
  return (
    <SpotlightCard className="flex h-full flex-col p-6">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between">
        <span className="pill border-accent/25 text-accent">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Now building
        </span>
        <Zap className="h-4 w-4 text-accent/70" />
      </div>

      <h3 className="mt-5 font-display text-xl leading-tight">
        lemoGamePad ultimate
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        An Android phone as a wireless gamepad for Windows and Linux — low
        latency, QR pairing, up to eight controllers.
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {["Kotlin", "Wi-Fi", "Bluetooth HID", "USB"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line/10 bg-surface/[0.04] px-2.5 py-1 font-mono text-[10px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      {repo && (
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-accent transition-opacity hover:opacity-80"
        >
          Track progress
          <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </SpotlightCard>
  );
}

function ActivityCard() {
  const recent = [...data.repos]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 3);

  return (
    <SpotlightCard className="flex h-full flex-col p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base">Recent pushes</h3>
        <Activity className="h-4 w-4 text-muted" />
      </div>
      <ul className="mt-4 space-y-1">
        {recent.map((repo) => (
          <li key={repo.name}>
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface/[0.05]"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: languageColor(repo.language) }}
              />
              <span className="min-w-0 flex-1 truncate text-sm text-fg/85 group-hover:text-fg">
                {repo.name}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-muted">
                {timeAgo(repo.updatedAt)}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/70">
        Pulled {timeAgo(data.generatedAt)}
      </p>
    </SpotlightCard>
  );
}

function ContactCard() {
  return (
    <SpotlightCard className="flex h-full flex-col bg-accent/[0.05] p-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dot-grid"
        aria-hidden="true"
      />
      <h3 className="relative font-display text-xl leading-tight">
        Got a weird hardware idea?
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted">
        I like problems where a phone has to talk to something it was never
        designed to talk to. Open an issue or send a message.
      </p>
      <a
        href={site.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary relative mt-auto w-full pt-2.5"
      >
        Start on GitHub
        <ArrowRight className="h-4 w-4" />
      </a>
      <p className="relative mt-3 text-center font-mono text-[10px] text-muted/70">
        fastest reply is a GitHub issue
      </p>
    </SpotlightCard>
  );
}

export function Bento() {
  return (
    <section id="about" className="container-page scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <SectionHeader
          eyebrow="01 — About"
          title="The whole picture, in one screen."
          description="Who I am, what I ship, and the pulse of the GitHub account behind it. Everything below is generated from real repository data."
          right={
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost shrink-0"
            >
              <Github className="h-4 w-4" />
              @{site.githubUser}
            </a>
          }
        />
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-2">
          <IdentityCard />
        </Reveal>
        <Reveal delay={60} className="md:col-span-4">
          <StatsCard />
        </Reveal>
        <Reveal delay={40} className="md:col-span-4">
          <ContributionCard />
        </Reveal>
        <Reveal delay={100} className="md:col-span-2">
          <LanguagesCard />
        </Reveal>
        <Reveal delay={60} className="md:col-span-2">
          <NowCard />
        </Reveal>
        <Reveal delay={120} className="md:col-span-2">
          <ActivityCard />
        </Reveal>
        <Reveal delay={180} className="md:col-span-2">
          <ContactCard />
        </Reveal>
      </div>
    </section>
  );
}
