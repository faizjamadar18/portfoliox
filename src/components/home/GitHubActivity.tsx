import { useEffect, useState } from "react";
import type { GitHubActivityPayload } from "@/routes/api.activity";

function formatRelativeTime(isoDate: string, nowMs: number): string {
  const thenMs = Date.parse(isoDate);
  if (!Number.isFinite(thenMs)) return "";

  const diffSeconds = Math.max(0, Math.floor((nowMs - thenMs) / 1000));
  if (diffSeconds < 60) return "just now";

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths}mo ago`;

  return `${Math.floor(diffMonths / 12)}y ago`;
}

export function GitHubActivity() {
  const [activity, setActivity] = useState<GitHubActivityPayload | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await fetch("/api/activity");
        const data = (await res.json()) as GitHubActivityPayload | null;
        if (active && data?.repo && data?.updatedAt) {
          setActivity(data);
        }
      } catch (err) {
        console.error("Failed to fetch GitHub activity", err);
      }
    })();

    const interval = setInterval(() => setNowMs(Date.now()), 60_000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  if (!activity) return null;

  const relativeTime = formatRelativeTime(activity.updatedAt, nowMs);

  return (
    <div className="flex flex-col items-end text-right gap-0.5 tabular-nums min-w-0">
      <p className="text-muted-foreground/80 whitespace-nowrap">
        Last commit{relativeTime ? ` · ${relativeTime}` : ""}
      </p>
      <a
        href={activity.url}
        target="_blank"
        rel="noopener noreferrer"
        title={activity.message}
        className="max-w-full truncate text-muted-foreground/80 hover:opacity-80 transition-opacity"
      >
        on <span className="font-medium text-foreground/90">{activity.repo}</span>
      </a>
    </div>
  );
}
