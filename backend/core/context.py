from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


@dataclass
class ScanContext:
    """
    Shared state for a scan run.
    Used by worker/engine/crawler/api.
    """

    scan_id: str
    target: str

    status: str = "created"  # created | running | completed | failed | stopped
    created_at: str = field(default_factory=_utc_now)
    started_at: Optional[str] = None
    finished_at: Optional[str] = None

    progress: float = 0.0  # 0.0 to 100.0
    current_url: Optional[str] = None

    discovered_urls: List[str] = field(default_factory=list)
    scanned_urls: List[str] = field(default_factory=list)

    vulnerabilities: List[Dict[str, Any]] = field(default_factory=list)

    errors: List[Dict[str, Any]] = field(default_factory=list)
    meta: Dict[str, Any] = field(default_factory=dict)

    stop_requested: bool = False

    def start(self):
        self.status = "running"
        self.started_at = _utc_now()
        self.progress = 0.0

    def finish(self):
        self.status = "completed"
        self.finished_at = _utc_now()
        self.progress = 100.0

    def fail(self, error: str):
        self.status = "failed"
        self.finished_at = _utc_now()
        self.errors.append({"time": _utc_now(), "error": str(error)})

    def stop(self):
        self.stop_requested = True
        self.status = "stopped"
        self.finished_at = _utc_now()

    def add_vulnerability(self, vuln: Any):
        # supports Vulnerability object or dict
        if hasattr(vuln, "to_dict"):
            self.vulnerabilities.append(vuln.to_dict())
        elif isinstance(vuln, dict):
            self.vulnerabilities.append(vuln)
        else:
            self.vulnerabilities.append({"raw": str(vuln)})

    def to_dict(self) -> Dict[str, Any]:
        return {
            "scan_id": self.scan_id,
            "target": self.target,
            "status": self.status,
            "created_at": self.created_at,
            "started_at": self.started_at,
            "finished_at": self.finished_at,
            "progress": self.progress,
            "current_url": self.current_url,
            "discovered_urls": self.discovered_urls,
            "scanned_urls": self.scanned_urls,
            "vulnerabilities": self.vulnerabilities,
            "errors": self.errors,
            "meta": self.meta,
            "stop_requested": self.stop_requested,
        }
