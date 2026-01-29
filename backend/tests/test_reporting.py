import os
from reporting.report_builder import ReportBuilder
from reporting.json_expoter import JSONExporter


def test_report_builder_and_json_export(tmp_path):
    builder = ReportBuilder()

    report = builder.build(
        scan_id="scan_1",
        target="https://example.com",
        vulnerabilities=[
            {
                "title": "Test Vuln",
                "severity": "high",
                "confidence": 0.9,
                "endpoint": "https://example.com/a",
            }
        ],
        meta={"total_urls": 1},
    )

    exporter = JSONExporter()
    out = exporter.export(report.to_dict(), str(tmp_path / "report.json"))

    assert os.path.exists(out)
