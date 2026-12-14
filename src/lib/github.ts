import { createServerFn } from "@tanstack/react-start";

const OPENBOT_REPO = "CopilotKit/OpenBot";
const FALLBACK_STARS = 15_762;
const CACHE_TTL_MS = 86_400_000; // 24 hours
// Don't re-hit GitHub on every request while it's failing (e.g. rate limited).
const FAILURE_BACKOFF_MS = 1_800_000; // 30 minutes

let cache: { count: number; fetchedAt: number } | null = null;
let lastFailedAt = 0;

export const getOpenBotStars = createServerFn({ method: "GET" }).handler(
  async () => {
    const now = Date.now();

    if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
      return cache.count;
    }
    if (now - lastFailedAt < FAILURE_BACKOFF_MS) {
      return cache?.count ?? FALLBACK_STARS;
    }

    try {
      const headers: Record<string, string> = {
        Accept: "application/vnd.github+json",
        // GitHub API rejects requests without a User-Agent (403).
        "User-Agent": OPENBOT_REPO,
      };
      // Optional: raises the limit from 60 to 5,000 req/hour.
      if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      }

      const res = await fetch(`https://api.github.com/repos/${OPENBOT_REPO}`, {
        headers,
      });
      if (!res.ok) {
        throw new Error(`GitHub API responded with ${res.status}`);
      }

      const data = (await res.json()) as { stargazers_count?: number };
      if (typeof data.stargazers_count !== "number") {
        throw new Error("GitHub API response is missing stargazers_count");
      }

      cache = { count: data.stargazers_count, fetchedAt: now };
      lastFailedAt = 0;
      return cache.count;
    } catch (error) {
      // biome-ignore lint/suspicious/noConsole: intentional server-side logging
      console.error(`Failed to fetch ${OPENBOT_REPO} stars:`, error);
      lastFailedAt = now;
      // Serve stale data when available so the page never breaks if GitHub is down.
      return cache?.count ?? FALLBACK_STARS;
    }
  }
);

export function formatStars(count: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumSignificantDigits: 3,
  })
    .format(count)
    .toLowerCase();
}
