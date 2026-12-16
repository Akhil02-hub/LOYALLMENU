/**
 * Lightweight in-memory sliding-window rate limiter.
 * Suitable for single-instance deployments; for multi-region or serverless
 * deployments, replace with a shared store such as Redis/Upstash.
 */
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 8;

const buckets = new Map<string, number[]>();

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const existing = (buckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (existing.length >= MAX_REQUESTS) {
    const oldest = existing[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    buckets.set(key, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  buckets.set(key, existing);

  // Opportunistic cleanup to keep memory bounded
  if (buckets.size > 500) {
    for (const [bucketKey, timestamps] of buckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) buckets.delete(bucketKey);
      else buckets.set(bucketKey, fresh);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
