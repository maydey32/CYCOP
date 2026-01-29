from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict


class JSONExporter:
    def export(self, report: Dict[str, Any], output_path: str) -> str:
        p = Path(output_path)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(report, indent=2), encoding="utf-8")
        return str(p)
