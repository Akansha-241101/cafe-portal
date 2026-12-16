const TIME = { hour: "2-digit", minute: "2-digit", hour12: false };
const DAY = { day: "numeric", month: "short" };

// Formats a timestamp as "14:05" for today, or "16 Dec, 14:05" for other days.
export function formatTime(value) {
  const date = new Date(value);
  const time = date.toLocaleTimeString("en-GB", TIME);
  const isToday = date.toDateString() === new Date().toDateString();
  return isToday ? time : `${date.toLocaleDateString("en-GB", DAY)}, ${time}`;
}
