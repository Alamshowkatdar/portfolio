import snapshot from "@/data/github.json";
import { featured, site } from "@/lib/site";

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
  createdAt: string;
  archived: boolean;
  fork: boolean;
};

export type Snapshot = {
  generatedAt: string;
  user: {
    login: string;
    name: string | null;
    bio: string | null;
    avatar: string;
    blog: string | null;
    location: string | null;
    followers: number;
    following: number;
    publicRepos: number;
  };
  stats: {
    totalContributions: number;
    commits: number;
    pullRequests: number;
    issues: number;
    currentStreak: number;
    longestStreak: number;
  };
  languages: { name: string; count: number }[];
  pinned: string[];
  contributions: { date: string; count: number }[];
  repos: Repo[];
};

export const data = snapshot as Snapshot;

export const LANGUAGE_COLORS: Record<string, string> = {
  Kotlin: "#a97bff",
  Rust: "#dea584",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Python: "#3572a5",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Dart: "#00b4ab",
  Go: "#00add8",
  Ruby: "#701516",
  Swift: "#f05138",
  Lua: "#000080",
};

export function languageColor(name: string | null | undefined) {
  if (!name) return "#8b95a7";
  return LANGUAGE_COLORS[name] ?? "#8b95a7";
}

export const repoByName = new Map(data.repos.map((r) => [r.name, r]));

export const featuredProjects = featured
  .map((f) => {
    const repo = repoByName.get(f.repo);
    if (!repo) return null;
    return {
      ...repo,
      blurb: f.blurb,
      tag: f.tag,
      accent: f.accent,
      wide: f.wide ?? false,
    };
  })
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

export const projects = (() => {
  const curated = new Set(featured.map((f) => f.repo));
  const rest = data.repos.filter(
    (repo) =>
      !curated.has(repo.name) &&
      repo.name.toLowerCase() !== data.user.login.toLowerCase() &&
      !repo.name.startsWith(".github"),
  );
  return [...featuredProjects, ...rest.map((repo) => ({ ...repo }))];
})();

export const totals = {
  repos: data.repos.length,
  stars: data.repos.reduce((sum, r) => sum + r.stars, 0),
  forks: data.repos.reduce((sum, r) => sum + r.forks, 0),
  languages: data.languages.length,
  contributions: data.stats.totalContributions,
};

export const topLanguages = data.languages.slice(0, 5);

export function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const mins = Math.round(diff / 60_000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

export function compact(n: number): string {
  return Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}

/** Last 52 weeks of contributions aligned into Sunday-first columns. */
export function contributionWeeks() {
  const days = data.contributions.slice(-364);
  if (days.length === 0) return [];
  const first = new Date(days[0].date + "T00:00:00Z");
  const pad = first.getUTCDay();
  const padded: ({ date: string; count: number } | null)[] = [
    ...Array.from({ length: pad }, () => null),
    ...days,
  ];
  const weeks: ({ date: string; count: number } | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export const siteMeta = {
  name: site.name,
  role: site.role,
  url: site.url,
};
