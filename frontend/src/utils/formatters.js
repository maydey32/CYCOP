/* ===============================
   DATE & TIME FORMATTERS
================================ */

/**
 * Formats ISO date / timestamp to readable date
 * Example: 2026-01-12T10:22:30Z → Jan 12, 2026
 */
export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats ISO date to date + time
 * Example: Jan 12, 2026 • 10:22 AM
 */
export function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  return `${date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })} • ${date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

/* ===============================
   STATUS & SEVERITY FORMATTERS
================================ */

/**
 * Normalize scan status labels
 */
export function formatScanStatus(status) {
  if (!status) return "Unknown";

  const map = {
    queued: "Queued",
    running: "In Progress",
    completed: "Completed",
    failed: "Failed",
    cancelled: "Cancelled",
  };

  return map[status.toLowerCase()] || status;
}

/**
 * Severity label formatter
 */
export function formatSeverity(severity) {
  if (severity == null) return "None";

  const level = Number(severity);

  if (level >= 9) return "Critical";
  if (level >= 7) return "High";
  if (level >= 4) return "Medium";
  if (level >= 1) return "Low";
  return "Info";
}

/**
 * Severity color helper (for charts / badges)
 */
export function severityColor(severity) {
  const level = Number(severity);

  if (level >= 9) return "#dc2626"; // red
  if (level >= 7) return "#ea580c"; // orange
  if (level >= 4) return "#eab308"; // yellow
  if (level >= 1) return "#22c55e"; // green
  return "#64748b"; // gray
}

/* ===============================
   NUMERIC FORMATTERS
================================ */

/**
 * Percent formatter
 * Example: 0.37 → 37%
 */
export function formatPercent(value) {
  if (value == null) return "—";
  return `${Math.round(value * 100)}%`;
}

/**
 * Risk score formatter (0–10)
 */
export function formatRiskScore(score) {
  if (score == null) return "—";
  return Number(score).toFixed(1);
}

/**
 * Large number formatter
 * Example: 12034 → 12,034
 */
export function formatNumber(value) {
  if (value == null) return "—";
  return new Intl.NumberFormat().format(value);
}

/* ===============================
   TEXT UTILITIES
================================ */

/**
 * Capitalize first letter
 */
export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Shorten long text with ellipsis
 */
export function truncate(text, length = 80) {
  if (!text) return "";
  return text.length > length
    ? `${text.slice(0, length)}…`
    : text;
}
