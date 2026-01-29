
const API_BASE_URL = "http://127.0.0.1:8000";

/**
 * Download PDF report for a scan
 */
export async function downloadReport(scanId) {
  const response = await fetch(
    `${API_BASE_URL}/report/pdf?scan_id=${scanId}`,
    {
      method: "GET",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to download report");
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `security_report_${scanId}.pdf`;
  a.click();

  window.URL.revokeObjectURL(url);
}

/**
 * Fetch report metadata (future use)
 */
export function getReportSummary(scanId) {
  return fetch(`${API_BASE_URL}/report/summary/${scanId}`).then((r) =>
    r.json()
  );
}
