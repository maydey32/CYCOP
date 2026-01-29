from __future__ import annotations

from dataclasses import dataclass
from difflib import SequenceMatcher
from typing import Any, Dict, Optional

from .feature_extractor import FeatureExtractor, ResponseFeatures


def _safe_text(resp: Any, limit: int = 50000) -> str:
    if resp is None:
        return ""
    if hasattr(resp, "text"):
        t = getattr(resp, "text", "") or ""
    elif isinstance(resp, dict):
        t = resp.get("text") or resp.get("body") or ""
    else:
        t = str(resp)

    t = str(t)
    if len(t) > limit:
        return t[:limit]
    return t


@dataclass
class DiffResult:
    similarity: float
    length_delta: int
    status_changed: bool
    feature_delta: Dict[str, float]
    notes: str = ""

    def to_dict(self) -> Dict[str, Any]:
        return {
            "similarity": self.similarity,
            "length_delta": self.length_delta,
            "status_changed": self.status_changed,
            "feature_delta": self.feature_delta,
            "notes": self.notes,
        }


class ResponseDiffer:
    """
    Compares baseline vs attacked response.
    Used by attack modules to decide if injection changed output meaningfully.
    """

    def __init__(self):
        self.extractor = FeatureExtractor()

    def compare(
        self,
        baseline_resp: Any,
        test_resp: Any,
        *,
        baseline_features: Optional[ResponseFeatures] = None,
        test_features: Optional[ResponseFeatures] = None,
    ) -> DiffResult:
        base_text = _safe_text(baseline_resp)
        test_text = _safe_text(test_resp)

        similarity = SequenceMatcher(None, base_text, test_text).ratio()

        if baseline_features is None:
            baseline_features = self.extractor.extract(baseline_resp)
        if test_features is None:
            test_features = self.extractor.extract(test_resp)

        length_delta = test_features.content_length - baseline_features.content_length
        status_changed = baseline_features.status_code != test_features.status_code

        # numeric deltas
        b = baseline_features.to_dict()
        t = test_features.to_dict()

        feature_delta: Dict[str, float] = {}
        for k in b.keys():
            try:
                feature_delta[k] = float(t[k]) - float(b[k])
            except Exception:
                feature_delta[k] = 0.0

        notes = ""
        if status_changed:
            notes += "HTTP status changed. "
        if abs(length_delta) > 300:
            notes += "Large content length change. "
        if similarity < 0.85:
            notes += "Low similarity. "

        return DiffResult(
            similarity=float(similarity),
            length_delta=int(length_delta),
            status_changed=bool(status_changed),
            feature_delta=feature_delta,
            notes=notes.strip(),
        )

    def is_significant_change(
        self,
        diff: DiffResult,
        *,
        min_length_delta: int = 300,
        max_similarity: float = 0.85,
        allow_status_change: bool = True,
    ) -> bool:
        if allow_status_change and diff.status_changed:
            return True
        if abs(diff.length_delta) >= min_length_delta:
            return True
        if diff.similarity <= max_similarity:
            return True
        return False
