from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any, Dict, List, Optional

from core.analysis import ResponseDiffer, Vulnerability


@dataclass
class AttackResult:
    vulnerabilities: List[Vulnerability]
    meta: Dict[str, Any]


class BaseAttack(ABC):
    """
    Base class for all attacks like SQLi, XSS, IDOR etc.
    """

    name: str = "base"
    description: str = "Base attack"
    enabled: bool = True

    def __init__(self):
        self.differ = ResponseDiffer()

    @abstractmethod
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
        """
        Must return AttackResult(vulnerabilities=[...], meta={...})
        """
        raise NotImplementedError

    def _make_vuln(
        self,
        *,
        title: str,
        severity: str,
        confidence: float,
        target_url: str,
        endpoint: Optional[str] = None,
        parameter: Optional[str] = None,
        method: Optional[str] = None,
        description: Optional[str] = None,
        evidence: Optional[str] = None,
        payload: Optional[str] = None,
        attack_type: Optional[str] = None,
        tags: Optional[List[str]] = None,
        request: Optional[Dict[str, Any]] = None,
        response: Optional[Dict[str, Any]] = None,
    ) -> Vulnerability:
        return Vulnerability.create(
            title=title,
            severity=severity,
            confidence=confidence,
            target_url=target_url,
            endpoint=endpoint,
            parameter=parameter,
            method=method,
            description=description,
            evidence=evidence,
            payload=payload,
            attack_type=attack_type or self.name,
            tags=tags or [],
            request=request or {},
            response=response or {},
        )
