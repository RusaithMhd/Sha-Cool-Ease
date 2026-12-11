interface RateRecord {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateRecord>();

export function checkRateLimit(
  identifier: string,
  maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 5),
  windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 600_000)
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const current = store.get(identifier);

  if (!current || now > current.resetAt) {
    const next: RateRecord = { count: 1, resetAt: now + windowMs };
    store.set(identifier, next);
    return { allowed: true, remaining: Math.max(0, maxRequests - 1), resetAt: next.resetAt };
  }

  if (current.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  store.set(identifier, current);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - current.count),
    resetAt: current.resetAt,
  };
}
