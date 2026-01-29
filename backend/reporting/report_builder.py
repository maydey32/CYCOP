from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any, Dict, List


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


@dataclass
class Report:
    scan_id: str
    target: str
    created_at: str
    summary: Dict[str, Any]
    vulnerabilities: List[Dict[str, Any]]

    def to_dict(self) -> Dict[str, Any]:
        return {
            "scan_id": self.scan_id,
            "target": self.target,
            "created_at": self.created_at,
            "summary": self.summary,
            "vulnerabilities": self.vulnerabilities,
        }


class ReportBuilder:
    def build(
        self,
        *,
        scan_id: str,
        target: str,
        vulnerabilities: List[Dict[str, Any]],
        meta: Dict[str, Any] | None = None,
    ) -> Report:
        meta = meta or {}

        sev_count: Dict[str, int] = {}
        for v in vulnerabilities:
            sev = str(v.get("severity", "low")).lower()
            sev_count[sev] = sev_count.get(sev, 0) + 1

        summary = {
            "total_vulnerabilities": len(vulnerabilities),
            "severity_count": sev_count,
            "meta": meta,
        }

        return Report(
            scan_id=scan_id,
            target=target,
            created_at=_utc_now(),
            summary=summary,
            vulnerabilities=vulnerabilities,
        )
