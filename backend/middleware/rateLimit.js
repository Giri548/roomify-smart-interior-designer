function createRateLimiter({ windowMs = 60000, max = 120 } = {}) {
  const hits = new Map();
  return function checkLimit(ip = '127.0.0.1') {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter(ts => now - ts < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    return { allowed: recent.length <= max, remaining: Math.max(0, max - recent.length) };
  };
}

module.exports = { createRateLimiter };
