/**
 * The 1911 Circle — the Foundation's $19.11/month giving program for the
 * 2028 Grand Conclave. It lives on its own site (Cloudflare Pages, repo
 * C:\dev\1911circle); this site only links to it and shows its member count.
 */
export const CIRCLE_URL = "https://1911circle.com";
export const CIRCLE_GIVE_URL = `${CIRCLE_URL}/give`;
export const CIRCLE_WALL_URL = `${CIRCLE_URL}/wall`;

/** Public, CORS-open wall summary from 1911circle.com (no donor details beyond listed names). */
const CIRCLE_WALL_API = `${CIRCLE_URL}/api/wall`;

export interface CircleCounts {
  members: number;
  founders: number;
  goal: number;
}

/**
 * Live member counts for the homepage band. Failure-safe: returns null if the
 * 1911 Circle site is unreachable, and the band simply renders without numbers.
 */
export async function getCircleCounts(): Promise<CircleCounts | null> {
  try {
    const res = await fetch(CIRCLE_WALL_API, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      members: Number(data?.counts?.members) || 0,
      founders: Number(data?.counts?.founders) || 0,
      goal: Number(data?.goal) || 100,
    };
  } catch {
    return null;
  }
}
