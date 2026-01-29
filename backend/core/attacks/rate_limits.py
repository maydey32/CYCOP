from __future__ import annotations

import time
from typing import Any, Dict, Optional

from core.attacks.base import AttackResult, BaseAttack


def _send(session: Any, method: str, url: str, *, params=None, data=None, headers=None):
    if session is None:
        raise RuntimeError("No session provided")

    m = (method or "GET").upper()
    if hasattr(session, "request"):
        return session.request(m, url, params=params, data=data, headers=headers)
    if m == "GET" and hasattr(session, "get"):
        return session.get(url, params=params, headers=headers)
    if m == "POST" and hasattr(session, "post"):
        return session.post(url, data=data, headers=headers)
    raise RuntimeError("Session does not support request/get/post")


class RateLimitAttack(BaseAttack):
    name = "rate_limit"
    description = "Checks if endpoint has basic rate limiting (429 detection)"

    def run(
        self,
        *,
        url: str,
        method: str = "GET",
        params: Optional[Dict[str, Any]] = None,
        data: Optional[Dict[str, Any]] = None,
        headers: Optional[Dict[str, str]] = None,
        session: Any = None,
        baseline_resp: Any = None,
    ) -> AttackResult:
        meta: Dict[str, Any] = {"requests_sent": 0}
        vulns = []

        # Send small burst
        status_codes = []
        for _ in range(8):
            meta["requests_sent"] += 1
            try:
                r = _send(session, method, url, params=params, data=data, headers=headers)
                status_codes.append(int(getattr(r, "status_code", 0) or 0))
            except Exception as e:
                meta.setdefault("errors", []).append(str(e))
                break
            time.sleep(0.15)

        # if never got 429, might be missing rate limit
        if status_codes and 429 not in status_codes:
            vulns.append(
                self._make_vuln(
                    title="Missing/Weak Rate Limiting (Heuristic)",
                    severity="medium",
                    confidence=0.6,
                    target_url=url,
                    endpoint=url,
                    method=method,
                    description="Burst requests did not trigger HTTP 429. Rate limiting may be missing.",
                    evidence=f"Status codes observed: {status_codes}",
                    attack_type=self.name,
                    tags=["rate-limit", "dos-risk"],
                    request={"url": url, "method": method, "params": params},
                    response={"status_codes": status_codes},
                )
            )

        return AttackResult(vulnerabilities=vulns, meta=meta)
