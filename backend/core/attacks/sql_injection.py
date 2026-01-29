from __future__ import annotations

from typing import Any, Dict, Optional

from core.analysis import FeatureExtractor
from core.attacks.base import AttackResult, BaseAttack
from core.payloads.sql import SQLI_BASIC, SQLI_TIME_BASED


def _send(session: Any, method: str, url: str, *, params=None, data=None, headers=None):
    if session is None:
        raise RuntimeError("No session provided to send HTTP request")

    m = (method or "GET").upper()
    if hasattr(session, "request"):
        return session.request(m, url, params=params, data=data, headers=headers)
    if m == "GET" and hasattr(session, "get"):
        return session.get(url, params=params, headers=headers)
    if m == "POST" and hasattr(session, "post"):
        return session.post(url, data=data, headers=headers)
    raise RuntimeError("Session does not support request/get/post")


class SQLInjectionAttack(BaseAttack):
    name = "sqli"
    description = "Detects possible SQL Injection using error-based + diff heuristics"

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

        payloads = list(SQLI_BASIC) + list(SQLI_TIME_BASED)

        # baseline
        if baseline_resp is None and session is not None:
            try:
                baseline_resp = _send(session, method, url, params=params, data=data, headers=headers)
            except Exception:
                baseline_resp = None

        base_feat = self.extractor.extract(baseline_resp) if baseline_resp is not None else None

        for payload in payloads:
            meta["tested"] += 1

            test_params = dict(params or {})
            test_params.setdefault("q", payload)

            try:
                resp = _send(session, method, url, params=test_params, data=data, headers=headers)
            except Exception as e:
                meta.setdefault("errors", []).append(str(e))
                continue

            feat = self.extractor.extract(resp)

            if feat.sql_error_hits > 0:
                vulns.append(
                    self._make_vuln(
                        title="Possible SQL Injection (Error-based)",
                        severity="high",
                        confidence=min(0.95, 0.55 + 0.15 * feat.sql_error_hits),
                        target_url=url,
                        endpoint=url,
                        parameter="q",
                        method=method,
                        description="Response contains SQL error patterns after SQL payload.",
                        evidence=f"SQL error hits: {feat.sql_error_hits}",
                        payload=payload,
                        attack_type=self.name,
                        tags=["sqli", "error-based"],
                        request={"url": url, "params": test_params, "method": method},
                        response={"status_code": feat.status_code, "content_length": feat.content_length},
                    )
                )
                continue

            if baseline_resp is not None and base_feat is not None:
                diff = self.differ.compare(baseline_resp, resp, baseline_features=base_feat, test_features=feat)
                if self.differ.is_significant_change(diff, min_length_delta=400, max_similarity=0.80):
                    vulns.append(
                        self._make_vuln(
                            title="Suspicious SQL Injection Behavior (Response changed)",
                            severity="medium",
                            confidence=0.55,
                            target_url=url,
                            endpoint=url,
                            parameter="q",
                            method=method,
                            description="Response changed significantly after SQL-like payload.",
                            evidence=diff.notes or f"Similarity={diff.similarity:.2f}, Δlen={diff.length_delta}",
                            payload=payload,
                            attack_type=self.name,
                            tags=["sqli", "heuristic"],
                            request={"url": url, "params": test_params, "method": method},
                            response={"status_code": feat.status_code, "content_length": feat.content_length},
                        )
                    )

        return AttackResult(vulnerabilities=vulns, meta=meta)
