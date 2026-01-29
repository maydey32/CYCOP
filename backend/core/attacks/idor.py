from __future__ import annotations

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


class IDORAttack(BaseAttack):
    name = "idor"
    description = "Detects weak object access control by changing numeric identifiers"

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

        if baseline_resp is None:
            try:
                baseline_resp = _send(session, method, url, params=params, data=data, headers=headers)
            except Exception:
                baseline_resp = None

        if baseline_resp is None:
            return AttackResult(vulnerabilities=[], meta={"error": "No baseline response"})

        base_status = int(getattr(baseline_resp, "status_code", 0) or 0)
        base_text = getattr(baseline_resp, "text", "") or ""

        p = dict(params or {})
        if "id" not in p:
            return AttackResult(vulnerabilities=[], meta={"note": "No id param found"})

        try:
            original_id = int(str(p["id"]))
        except Exception:
            return AttackResult(vulnerabilities=[], meta={"note": "id param is not numeric"})

        for new_id in [original_id + 1, original_id + 2, max(1, original_id - 1)]:
            meta["tested"] += 1
            test_params = dict(p)
            test_params["id"] = str(new_id)

            try:
                resp = _send(session, method, url, params=test_params, data=data, headers=headers)
            except Exception as e:
                meta.setdefault("errors", []).append(str(e))
                continue

            status = int(getattr(resp, "status_code", 0) or 0)
            text = getattr(resp, "text", "") or ""

            if base_status == 200 and status == 200 and text != base_text:
                vulns.append(
                    self._make_vuln(
                        title="Possible IDOR (Insecure Direct Object Reference)",
                        severity="high",
                        confidence=0.7,
                        target_url=url,
                        endpoint=url,
                        parameter="id",
                        method=method,
                        description="Changing object identifier returns different content without access control.",
                        evidence=f"Changed id {original_id} -> {new_id} and got different response.",
                        payload=str(new_id),
                        attack_type=self.name,
                        tags=["idor", "access-control"],
                        request={"url": url, "params": test_params, "method": method},
                        response={"status_code": status, "content_length": len(text)},
                    )
                )

        return AttackResult(vulnerabilities=vulns, meta=meta)
