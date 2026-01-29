from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, List

from core.analysis import FeatureExtractor

FEATURE_ORDER: List[str] = [
    "status_code",
    "content_length",
    "word_count",
    "has_login_keywords",
    "has_error_keywords",
    "sql_error_hits",
    "xss_reflection_hits",
    "redirect_count",
]


@dataclass(frozen=True)
class FeatureVector:
    values: List[float]

    def to_list(self) -> List[float]:
        return list(self.values)


class FeatureBuilder:
    def __init__(self):
        self.fx = FeatureExtractor()

    def build(self, resp: Any) -> FeatureVector:
        d = self.fx.extract(resp).to_dict()

        # numeric safety + light normalization
        status_code = float(d.get("status_code", 0)) / 600.0
        content_length = min(float(d.get("content_length", 0)), 50000.0) / 50000.0
        word_count = min(float(d.get("word_count", 0)), 10000.0) / 10000.0

        has_login_keywords = float(d.get("has_login_keywords", 0))
        has_error_keywords = float(d.get("has_error_keywords", 0))
        sql_error_hits = min(float(d.get("sql_error_hits", 0)), 10.0) / 10.0
        xss_reflection_hits = min(float(d.get("xss_reflection_hits", 0)), 10.0) / 10.0
        redirect_count = min(float(d.get("redirect_count", 0)), 10.0) / 10.0

        values = [
            status_code,
            content_length,
            word_count,
            has_login_keywords,
            has_error_keywords,
            sql_error_hits,
            xss_reflection_hits,
            redirect_count,
        ]
        return FeatureVector(values=values)

    def build_from_dict(self, d: Dict[str, float]) -> FeatureVector:
        # assumes already normalized
        values = [float(d.get(k, 0.0)) for k in FEATURE_ORDER]
        return FeatureVector(values=values)
