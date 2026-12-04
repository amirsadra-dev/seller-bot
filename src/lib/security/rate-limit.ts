export type RateLimitResult = {
  allowed: boolean;
  count: number;
  remaining: number;
  retryAfterSeconds: number;
};

type Bucket = { count: number; resetAt: number };

/**
 * Fixed-window limiter held in process memory.
 *
 * The site is stateless and a single container is the documented deployment, so
 * an in-memory counter is enough to stop form flooding. It is intentionally not
 * shared between replicas: if you scale horizontally, put a shared limiter in
 * front of the app (proxy/edge) or replace this module.
 *
 * The map is capped and expired buckets are evicted so a flood of distinct IPs
 * cannot grow memory without bound.
 */
const MAX_BUCKETS = 5_000;
const buckets: Map<string, Bucket> =
  (globalThis as unknown as { __sellerBotRateLimits?: Map<string, Bucket> })
    .__sellerBotRateLimits ?? new Map<string, Bucket>();
(globalThis as unknown as { __sellerBotRateLimits?: Map<string, Bucket> })
  .__sellerBotRateLimits = buckets;

function evictExpired(now: number): void {
  if (buckets.size <= MAX_BUCKETS) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
    if (buckets.size <= MAX_BUCKETS) return;
  }
  // Still too many live buckets: drop the oldest insertions.
  let excess = buckets.size - MAX_BUCKETS;
  for (const key of buckets.keys()) {
    if (excess-- <= 0) break;
    buckets.delete(key);
  }
}

export function consumeRateLimit(options: {
  key: string;
  limit: number;
  windowSeconds: number;
}): RateLimitResult {
  const { key, limit, windowSeconds } = options;
  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }

  bucket.count += 1;
  evictExpired(now);

  return {
    allowed: bucket.count <= limit,
    count: bucket.count,
    remaining: Math.max(0, limit - bucket.count),
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

export function retryMessage(seconds: number): string {
  const minutes = Math.ceil(seconds / 60);
  return `تعداد درخواست‌ها بیش از حد مجاز است. لطفاً حدود ${minutes} دقیقه دیگر دوباره تلاش کنید.`;
}
