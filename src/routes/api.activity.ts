import { createFileRoute } from "@tanstack/react-router";

const GITHUB_USERNAME = "faizjamadar18";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export type GitHubActivityPayload = {
  repo: string;
  url: string;
  updatedAt: string;
  message?: string;
};

let cachedActivity: GitHubActivityPayload | null = null;
let cachedAt = 0;

interface GitHubRepoItem {
  name: string;
  html_url: string;
  pushed_at: string | null;
  fork: boolean;
}

interface GitHubCommitItem {
  commit?: {
    message?: string;
    author?: { date?: string };
    committer?: { date?: string };
  };
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfoliox",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchLatestGitHubActivity(): Promise<GitHubActivityPayload | null> {
  const headers = githubHeaders();

  const reposRes = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&type=owner&per_page=6`,
    { headers, signal: AbortSignal.timeout(4000) },
  );
  if (!reposRes.ok) {
    throw new Error(`GitHub repos API returned ${reposRes.status}`);
  }

  const repos = (await reposRes.json()) as GitHubRepoItem[];
  const latestRepo =
    repos.find((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase()) ??
    repos.find((r) => !r.fork) ??
    repos[0];

  if (!latestRepo?.pushed_at) return null;

  let updatedAt = latestRepo.pushed_at;
  let message: string | undefined;

  try {
    const commitRes = await fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(latestRepo.name)}/commits?per_page=1`,
      { headers, signal: AbortSignal.timeout(3000) },
    );
    if (commitRes.ok) {
      const commits = (await commitRes.json()) as GitHubCommitItem[];
      const latestCommit = commits[0];
      const commitDate =
        latestCommit?.commit?.committer?.date || latestCommit?.commit?.author?.date;
      if (commitDate) updatedAt = commitDate;
      const firstLine = latestCommit?.commit?.message?.split("\n")[0]?.trim();
      if (firstLine) message = firstLine;
    }
  } catch {
    // Repo metadata already provides pushed_at and html_url.
  }

  return {
    repo: latestRepo.name,
    url: latestRepo.html_url,
    updatedAt,
    message,
  };
}

export const Route = createFileRoute("/api/activity")({
  server: {
    handlers: {
      GET: async () => {
        const now = Date.now();
        if (cachedActivity && now - cachedAt < CACHE_TTL_MS) {
          return new Response(JSON.stringify(cachedActivity), {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
            },
          });
        }

        try {
          const activity = await fetchLatestGitHubActivity();
          if (activity) {
            cachedActivity = activity;
            cachedAt = now;
          }
          return new Response(JSON.stringify(activity ?? cachedActivity), {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
            },
          });
        } catch (error) {
          console.error("Failed to fetch GitHub activity:", error);
          return new Response(JSON.stringify(cachedActivity), {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600",
            },
          });
        }
      },
    },
  },
});
