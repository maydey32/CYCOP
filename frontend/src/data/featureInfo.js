export const FEATURE_INFO = {
  Know: {
    title: "Know — Visibility Before Action",
    content: [
      "Observes application behavior, endpoints, inputs, and responses.",
      "Identifies exposed surfaces without altering application state.",
      "Collects signals required for safe and informed testing.",
      "No exploitation or mutation occurs at this stage."
    ]
  },
  Expose: {
    title: "Expose — Identify What Matters",
    content: [
      "Detects vulnerabilities, misconfigurations, and logic weaknesses.",
      "Uses behavior-based signals instead of relying only on CVE lists.",
      "Correlates multiple indicators to reduce false positives.",
      "Prioritizes findings based on impact and confidence."
    ]
  },
  Explore: {
    title: "Explore — Controlled Attack Simulation",
    content: [
      "Performs scoped, permission-aware active testing.",
      "Validates assumptions in authentication and access control.",
      "Attempts controlled exploitation to confirm real risk.",
      "Strong safeguards prevent damage or data corruption."
    ]
  },
  Fix: {
    title: "Fix — Actionable Outcomes",
    content: [
      "Provides evidence-backed findings with severity context.",
      "Includes technical details and executive-friendly summaries.",
      "Supports exportable reports for remediation workflows.",
      "Focuses on clarity, not noise."
    ]
  }
};
