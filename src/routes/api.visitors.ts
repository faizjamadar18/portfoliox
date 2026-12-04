import { createHash } from "node:crypto";
import { createFileRoute } from "@tanstack/react-router";

const VISITOR_COOKIE_NAME = "portfolio_visited";
const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year
const REDIS_COUNT_KEY = "portfolio:visitors:count";
const REDIS_IPS_KEY = "portfolio:visitors:ips";
const FALLBACK_COUNTAPI_KEY = "faizx-vercel-app-visitors";
const DEFAULT_INITIAL_COUNT = 7866;
const FALLBACK_COUNTAPI_BASELINE = 225;

const BOT_OR_PREVIEW_UA =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|twitterbot|discordbot|linkedinbot|slackbot|telegrambot|preview/i;

// Warm-instance fallback deduplication when Redis env vars are not configured yet.
const warmSeenIps = new Set<string>();
const MAX_WARM_IPS = 5000;

function hasVisitedCookie(cookieHeader: string | null): boolean {
  if (!cookieHeader) return false;
  return cookieHeader.split(";").some((part) => {
    const [rawName, ...rest] = part.trim().split("=");
    return rawName === VISITOR_COOKIE_NAME && rest.join("=") === "true";
  });
}

function getClientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    null
  );
}

function hashIp(ip: string): string {
  const salt = process.env.VISITORS_IP_SALT ?? "portfoliox-visitors";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function isAutomatedRequest(request: Request): boolean {
  const purpose = (
    request.headers.get("sec-purpose") ||
    request.headers.get("purpose") ||
    ""
  ).toLowerCase();
  if (purpose.includes("prefetch")) return true;

  const ua = request.headers.get("user-agent") ?? "";
  return BOT_OR_PREVIEW_UA.test(ua);
}

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0]?.trim() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function redisPipeline(
  config: { url: string; token: string },
  commands: Array<Array<string | number>>,
): Promise<Array<{ result: unknown; error?: string }>> {
  const res = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) {
    throw new Error(`Redis pipeline failed with status ${res.status}`);
  }
  return (await res.json()) as Array<{ result: unknown; error?: string }>;
}

function getSeedCount(): number {
  const initialCount = Number.parseInt(
    process.env.VISITORS_INITIAL_COUNT ?? String(DEFAULT_INITIAL_COUNT),
    10,
  );
  return Number.isFinite(initialCount) && initialCount > 0 ? initialCount : DEFAULT_INITIAL_COUNT;
}

async function countWithRedis(
  config: { url: string; token: string },
  shouldConsiderIncrement: boolean,
  ipHash: string | null,
): Promise<number> {
  const seed = getSeedCount();

  if (shouldConsiderIncrement) {
    let isNewVisitor = true;
    if (ipHash) {
      const [saddRes] = await redisPipeline(config, [["SADD", REDIS_IPS_KEY, ipHash]]);
      isNewVisitor = Number(saddRes?.result) === 1;
    }

    if (isNewVisitor) {
      if (seed > 0) {
        const [, incrRes] = await redisPipeline(config, [
          ["SET", REDIS_COUNT_KEY, seed, "NX"],
          ["INCR", REDIS_COUNT_KEY],
        ]);
        return Math.max(0, Number(incrRes?.result) || 0);
      }
      const [incrRes] = await redisPipeline(config, [["INCR", REDIS_COUNT_KEY]]);
      return Math.max(0, Number(incrRes?.result) || 0);
    }
  }

  const [getRes] = await redisPipeline(config, [["GET", REDIS_COUNT_KEY]]);
  const current = Number(getRes?.result);
  if (Number.isFinite(current) && current > 0) return current;
  return seed;
}

async function countWithFallback(
  shouldConsiderIncrement: boolean,
  ipHash: string | null,
): Promise<number> {
  const dedupeKey = ipHash ?? "unknown";
  const shouldHit = shouldConsiderIncrement && !warmSeenIps.has(dedupeKey);

  if (shouldHit) {
    if (warmSeenIps.size >= MAX_WARM_IPS) {
      warmSeenIps.clear();
    }
    warmSeenIps.add(dedupeKey);
  }

  const action = shouldHit ? "hit" : "get";
  const res = await fetch(
    `https://countapi.mileshilliard.com/api/v1/${action}/${FALLBACK_COUNTAPI_KEY}`,
    { signal: AbortSignal.timeout(4000) },
  );
  if (!res.ok) {
    throw new Error(`CountAPI returned status ${res.status}`);
  }
  const data = (await res.json()) as { value?: unknown };
  const parsed = Number(data?.value);
  if (!Number.isFinite(parsed) || parsed < 0) return getSeedCount();
  const offset = Math.max(0, getSeedCount() - FALLBACK_COUNTAPI_BASELINE);
  return parsed + offset;
}

function buildCookieHeader(secure: boolean): string {
  const expires = new Date(Date.now() + VISITOR_COOKIE_MAX_AGE * 1000).toUTCString();
  const parts = [
    `${VISITOR_COOKIE_NAME}=true`,
    "Path=/",
    `Expires=${expires}`,
    `Max-Age=${VISITOR_COOKIE_MAX_AGE}`,
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export const Route = createFileRoute("/api/visitors")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const visitedCookie = hasVisitedCookie(request.headers.get("cookie"));
        const automated = isAutomatedRequest(request);
        const clientIp = getClientIp(request);
        const ipHash = clientIp ? hashIp(clientIp) : null;
        const shouldConsiderIncrement = !visitedCookie && !automated;

        let count = 0;
        try {
          const redis = getRedisConfig();
          count = redis
            ? await countWithRedis(redis, shouldConsiderIncrement, ipHash)
            : await countWithFallback(shouldConsiderIncrement, ipHash);
        } catch (error) {
          console.error("Failed to update visitor count:", error);
          count = 0;
        }

        const headers = new Headers({
          "Content-Type": "application/json",
          "Cache-Control": "no-store, max-age=0",
        });

        if (!visitedCookie && !automated) {
          headers.set("Set-Cookie", buildCookieHeader(isHttpsRequest(request)));
        }

        return new Response(JSON.stringify({ count }), {
          status: 200,
          headers,
        });
      },
    },
  },
});
