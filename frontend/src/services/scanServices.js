import { api } from "./api";

/**
 * Start a new scan
 */
export function startScan(target, options = {}) {
  return api.post("/scan", {
    target,
    options,
  });
}

/**
 * Get available scan templates
 */
export function getScanTemplates() {
  return api.get("/scans/templates");
}

/**
 * Fetch scan history
 */
export function getScanHistory() {
  return api.get("/scans/history");
}

/**
 * Fetch single scan details (for analysis page)
 */
export function getScanById(scanId) {
  return api.get(`/scans/${scanId}`);
}
