from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional

from core.analysis import FeatureExtractor, Vulnerability
from core.attacks.base import BaseAttack, AttackResult
from ml.predictor import VulnerabilityPredictor


@dataclass
class ScanResult:
    target: str
    scanned_urls: List[str] = field(default_factory=list)
    vulnerabilities: List[Vulnerability] = field(default_factory=list)
    meta: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "target": self.target,
            "scanned_urls": self.scanned_urls,
            "vulnerabilities": [v.to_dict() for v in self.vulnerabilities],
            "meta": self.meta,
        }


class ScanEngine:
    def __init__(
        self,
        *,
        attacks: Optional[List[BaseAttack]] = None,
        session: Any = None,
        use_ml: bool = True,
    ):
        self.attacks = attacks or []
        self.session = session
        self.extractor = FeatureExtractor()
        self.use_ml = use_ml
        self.predictor = VulnerabilityPredictor() if use_ml else None

    def register_attack(self, attack: BaseAttack) -> None:
        self.attacks.append(attack)

    def _baseline_request(self, url: str, method: str, headers: Optional[Dict[str, str]]):
        if self.session is None:
            return None
        try:
            if hasattr(self.session, "get"):
                return self.session.get(url, headers=headers)
            if hasattr(self.session, "request"):
                return self.session.request(method, url, headers=headers)
        except Exception:
            return None
        return None

    def scan_urls(
        self,
        *,
        target: str,
        urls: List[str],
        method: str = "GET",
        headers: Optional[Dict[str, str]] = None,
    ) -> ScanResult:
        result = ScanResult(target=target)
        result.scanned_urls = list(dict.fromkeys(urls))

        for url in result.scanned_urls:
            baseline_resp = self._baseline_request(url, method, headers)

            # ML score baseline (optional)
            baseline_risk = None
            if self.use_ml and self.predictor is not None and baseline_resp is not None:
                try:
                    baseline_risk = self.predictor.predict_proba(baseline_resp)["probability"]
                except Exception:
                    baseline_risk = None

            for attack in self.attacks:
                if not getattr(attack, "enabled", True):
                    continue

                try:
                    ar: AttackResult = attack.run(
                        url=url,
                        method=method,
                        params=None,
                        data=None,
                        headers=headers,
                        session=self.session,
                        baseline_resp=baseline_resp,
                    )

                    if ar and ar.vulnerabilities:
                        # attach ML info to each vuln
                        for v in ar.vulnerabilities:
                            if self.use_ml and self.predictor is not None:
                                try:
                                    # if attack stored response info, use that
                                    # else fallback baseline risk
                                    v.response.setdefault("ml", {})
                                    v.response["ml"]["baseline_risk"] = baseline_risk
                                    # keep original confidence but also provide ml score
                                    v.response["ml"]["note"] = "ML score is heuristic unless trained model exists"
                                except Exception:
                                    pass
                            result.vulnerabilities.append(v)

                    if ar and ar.meta:
                        result.meta.setdefault("attack_meta", {}).setdefault(attack.name, []).append(
                            {"url": url, **ar.meta}
                        )

                except Exception as e:
                    result.meta.setdefault("attack_errors", []).append(
                        {"attack": attack.name, "url": url, "error": str(e)}
                    )

        result.meta["total_urls"] = len(result.scanned_urls)
        result.meta["total_vulns"] = len(result.vulnerabilities)

        sev_count: Dict[str, int] = {}
        for v in result.vulnerabilities:
            sev = (v.severity or "low").lower()
            sev_count[sev] = sev_count.get(sev, 0) + 1
        result.meta["severity_count"] = sev_count

        return result
