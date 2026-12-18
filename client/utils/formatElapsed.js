const MINUTE_MS = 60_000;
const HOUR_MINUTES = 60;
const DAY_MINUTES = 24 * HOUR_MINUTES;

// Time between two moments: "Just now", "25 min", "2 h 5 min" or "3 d".
// `now` is passed in so the label changes only when the data is refreshed.
export function formatElapsed(since, now) {
  const minutes = Math.floor((now - new Date(since).getTime()) / MINUTE_MS);
  if (minutes < 1) return "Just now";
  if (minutes < HOUR_MINUTES) return `${minutes} min`;
  if (minutes >= DAY_MINUTES) return `${Math.floor(minutes / DAY_MINUTES)} d`;
  return `${Math.floor(minutes / HOUR_MINUTES)} h ${minutes % HOUR_MINUTES} min`;
}
