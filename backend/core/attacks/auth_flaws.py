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


class AuthFlawsAttack(BaseAttack):
    name = "auth_flaws"
    description = "Checks basic auth misconfig signals (open endpoints / missing 401/403)"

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
        meta: Dict[str, Any] = {}
        vulns = []

        # request without auth header
        no_auth_headers = dict(headers or {})
        no_auth_headers.pop("Authorization", None)

        try:
            r = _send(session, method, url, params=params, data=data, headers=no_auth_headers)
        except Exception as e:
            return AttackResult(vulnerabilities=[], meta={"error": str(e)})

        status = int(getattr(r, "status_code", 0) or 0)

        # heuristic:
        # if endpoint looks like admin/private but still returns 200 without auth
        suspicious = any(x in url.lower() for x in ["admin", "dashboard", "internal", "private", "manage"])

        if suspicious and status == 200:
            vulns.append(
                self._make_vuln(
                    title="Possible Authentication Bypass / Missing Protection",
                    severity="high",
                    confidence=0.7,
                    target_url=url,
                    endpoint=url,
                    method=method,
                    description="Sensitive-looking endpoint returned 200 without Authorization header.",
                    evidence=f"Endpoint: {url}, status={status}",
                    attack_type=self.name,
                    tags=["auth", "access-control"],
                    request={"url": url, "method": method, "headers": no_auth_headers},
                    response={"status_code": status},
                )
            )

        # if it redirects to login page => good sign, not vuln
        meta["status_code"] = status
        return AttackResult(vulnerabilities=vulns, meta=meta)
