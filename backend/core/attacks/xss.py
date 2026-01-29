from __future__ import annotations

from typing import Any, Dict, Optional

from core.analysis import FeatureExtractor
from core.attacks.base import AttackResult, BaseAttack
from core.payloads.xss import XSS_REFLECTED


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


class XSSAttack(BaseAttack):
    name = "xss"
    description = "Detects reflected XSS via payload reflection heuristics"

    def __init__(self):
        super().__init__()
        self.extractor = FeatureExtractor()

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
        vulns = []
        meta: Dict[str, Any] = {"tested": 0}

        for payload in XSS_REFLECTED:
            meta["tested"] += 1

            test_params = dict(params or {})
            test_params.setdefault("q", payload)

            try:
                resp = _send(session, method, url, params=test_params, data=data, headers=headers)
            except Exception as e:
                meta.setdefault("errors", []).append(str(e))
                continue

            text = getattr(resp, "text", "") or ""
            feat = self.extractor.extract(resp)

            reflected = payload in text
            if reflected or feat.xss_reflection_hits > 0:
                vulns.append(
                    self._make_vuln(
                        title="Possible Reflected XSS",
                        severity="high",
                        confidence=0.85 if reflected else 0.65,
                        target_url=url,
                        endpoint=url,
                        parameter="q",
                        method=method,
                        description="Injected XSS payload appears reflected in response HTML.",
                        evidence="Payload reflected in response" if reflected else f"XSS pattern hits: {feat.xss_reflection_hits}",
                        payload=payload,
                        attack_type=self.name,
                        tags=["xss", "reflected"],
                        request={"url": url, "params": test_params, "method": method},
                        response={"status_code": feat.status_code, "content_length": feat.content_length},
                    )
                )

        return AttackResult(vulnerabilities=vulns, meta=meta)
