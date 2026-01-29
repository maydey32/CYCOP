from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, List

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer


class PDFExporter:
    def export(self, report: Dict[str, Any], output_path: str) -> str:
        p = Path(output_path)
        p.parent.mkdir(parents=True, exist_ok=True)

        doc = SimpleDocTemplate(str(p), pagesize=A4)
        styles = getSampleStyleSheet()
        story: List[Any] = []

        story.append(Paragraph("CyCop Scan Report", styles["Title"]))
        story.append(Spacer(1, 12))

        story.append(Paragraph(f"<b>Scan ID:</b> {report.get('scan_id')}", styles["Normal"]))
        story.append(Paragraph(f"<b>Target:</b> {report.get('target')}", styles["Normal"]))
        story.append(Paragraph(f"<b>Created:</b> {report.get('created_at')}", styles["Normal"]))
        story.append(Spacer(1, 12))

        summary = report.get("summary", {})
        story.append(Paragraph("<b>Summary</b>", styles["Heading2"]))
        story.append(Paragraph(f"Total Vulnerabilities: {summary.get('total_vulnerabilities', 0)}", styles["Normal"]))
        story.append(Paragraph(f"Severity Count: {summary.get('severity_count', {})}", styles["Normal"]))
        story.append(Spacer(1, 12))

        vulns = report.get("vulnerabilities", [])
        story.append(Paragraph("<b>Findings</b>", styles["Heading2"]))

        if not vulns:
            story.append(Paragraph("No vulnerabilities detected.", styles["Normal"]))
        else:
            for i, v in enumerate(vulns, start=1):
                story.append(Spacer(1, 8))
                story.append(Paragraph(f"{i}. {v.get('title', 'Untitled')}", styles["Heading3"]))
                story.append(Paragraph(f"<b>Severity:</b> {v.get('severity')}", styles["Normal"]))
                story.append(Paragraph(f"<b>Confidence:</b> {v.get('confidence')}", styles["Normal"]))
                story.append(Paragraph(f"<b>URL:</b> {v.get('endpoint') or v.get('target_url')}", styles["Normal"]))
                if v.get("parameter"):
                    story.append(Paragraph(f"<b>Parameter:</b> {v.get('parameter')}", styles["Normal"]))
                if v.get("evidence"):
                    story.append(Paragraph(f"<b>Evidence:</b> {v.get('evidence')}", styles["Normal"]))

        doc.build(story)
        return str(p)
