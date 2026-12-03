#!/usr/bin/env node
/**
 * Build-time GitHub snapshot.
 *
 * Pulls profile, repos, pinned repos and the contribution calendar once, so the
 * site stays fast and never hits the API from the browser. Re-run with:
 *
 *   npm run fetch:github
 *
 * Auth (optional but recommended, avoids rate limits):
 *   GITHUB_TOKEN=ghp_... npm run fetch:github
 * or have the GitHub CLI logged in (`gh auth login`).
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "Alamshowkatdar";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return "";
  }
}

const TOKEN = token();
const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "alam-portfolio-build",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function rest(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`REST ${path} -> ${res.status}`);
  return res.json();
}

async function graphql(query, variables) {
  if (!TOKEN) return null;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data ?? null;
}

function slimRepo(r) {
  return {
    name: r.name,
    description: r.description,
    url: r.html_url,
    homepage: r.homepage || null,
    language: r.language,
    stars: r.stargazers_count,
    forks: r.forks_count,
    topics: r.topics ?? [],
    updatedAt: r.pushed_at || r.updated_at,
    createdAt: r.created_at,
    archived: r.archived,
    fork: r.fork,
  };
}

const user = await rest(`/users/${USERNAME}`).catch(() => null);
const reposRaw = await rest(
  `/users/${USERNAME}/repos?per_page=100&sort=pushed&type=owner`,
).catch(() => []);

const repos = reposRaw
  .filter((r) => !r.fork)
  .map(slimRepo)
  .sort((a, b) => {
    if (b.stars !== a.stars) return b.stars - a.stars;
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

if (!user) {
  throw new Error(`Could not load /users/${USERNAME}; refusing to write a snapshot.`);
}
if (repos.length === 0) {
  throw new Error("No repositories returned; refusing to overwrite the snapshot.");
}

const gql = await graphql(
  `query ($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository { name }
        }
      }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount }
          }
        }
      }
    }
  }`,
  { login: USERNAME },
);

if (!gql?.user) {
  throw new Error(
    "GitHub GraphQL unavailable; refusing to write a snapshot without contribution data.",
  );
}

const pinned =
  gql?.user?.pinnedItems?.nodes?.map((n) => n?.name).filter(Boolean) ?? [];

const calendar = gql?.user?.contributionsCollection?.contributionCalendar;
const days =
  calendar?.weeks?.flatMap((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
    })),
  ) ?? [];

const stats = {
  totalContributions:
    calendar?.totalContributions ??
    gql?.user?.contributionsCollection?.totalCommitContributions ??
    0,
  commits:
    gql?.user?.contributionsCollection?.totalCommitContributions ?? 0,
  pullRequests:
    gql?.user?.contributionsCollection?.totalPullRequestContributions ?? 0,
  issues: gql?.user?.contributionsCollection?.totalIssueContributions ?? 0,
  currentStreak: 0,
  longestStreak: 0,
};

// streak math over the calendar
let run = 0;
let longest = 0;
for (const d of days) {
  if (d.count > 0) {
    run += 1;
    longest = Math.max(longest, run);
  } else {
    run = 0;
  }
}
stats.longestStreak = longest;
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].count > 0) stats.currentStreak += 1;
  else break;
}

const languageCounts = {};
for (const r of repos) {
  if (!r.language) continue;
  languageCounts[r.language] = (languageCounts[r.language] || 0) + 1;
}
const languages = Object.entries(languageCounts)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

const snapshot = {
  generatedAt: new Date().toISOString(),
  user: user
    ? {
        login: user.login,
        name: user.name,
        bio: user.bio,
        avatar: user.avatar_url,
        blog: user.blog,
        location: user.location,
        followers: user.followers,
        following: user.following,
        publicRepos: user.public_repos,
      }
    : { login: USERNAME, name: "Alam Showkat", avatar: "" },
  stats,
  languages,
  pinned,
  contributions: days,
  repos,
};

const outPath = join(root, "data", "github.json");
let output = snapshot;

try {
  const previous = JSON.parse(readFileSync(outPath, "utf8"));
  const content = ({ generatedAt, ...rest }) => rest;
  if (JSON.stringify(content(previous)) === JSON.stringify(content(snapshot))) {
    output = previous;
  }
} catch {
  // First run or unreadable file: write the fresh snapshot.
}

writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
console.log(
  `✔ Wrote data/github.json — ${repos.length} repos, ${days.length} contribution days, ${pinned.length} pinned.`,
);
