const UNITS = [
  ["y", 365 * 24 * 3600],
  ["mo", 30 * 24 * 3600],
  ["d", 24 * 3600],
  ["h", 3600],
  ["m", 60],
];


export function timeAgo(date) {
  const s = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
  for (const [unit, secs] of UNITS) {
    if (s >= secs) return `${Math.floor(s / secs)}${unit} ago`;
  }
  return "just now";
}

export const formatCount = (n) => new Intl.NumberFormat("ro-RO", { notation: n >= 10000 ? "compact" : "standard" }).format(n || 0);

export const plural = (n, one, many) => `${formatCount(n)} ${n === 1 ? one : many}`;
