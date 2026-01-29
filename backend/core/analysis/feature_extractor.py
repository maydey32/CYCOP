from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Any, Dict, Optional


_SQL_ERROR_PATTERNS = [
    r"you have an error in your sql syntax",
    r"warning:\s*mysql",
    r"unclosed quotation mark after the character string",
    r"quoted string not properly terminated",
    r"pg::syntaxerror",
    r"sqlite\/jdbc",
    r"sqlstate",
    r"syntax error",
    r"odbc",
    r"microsoft ole db provider for sql server",
    r"ora-\d{5}",
]

_XSS_REFLECTION_PATTERNS = [
    r"<script",
    r"onerror\s*=",
    r"onload\s*=",
    r"alert\s*\(",
    r"document\.cookie",
]


def _safe_text(x: Any, limit: int = 50000) -> str:
    if x is None:
        return ""
    s = str(x)
    if len(s) > limit:
        return s[:limit]
    return s


def _count_regex(text: str, patterns) -> int:
    t = text.lower()
    count = 0
    for p in patterns:
        if re.search(p, t, flags=re.IGNORECASE):
            count += 1
    return count


@dataclass
class ResponseFeatures:
    """
    Minimal, stable feature set.
    Useful for heuristic scoring + ML input.
    """
    status_code: int = 0
    content_length: int = 0
    word_count: int = 0

    has_login_keywords: int = 0
    has_error_keywords: int = 0

    sql_error_hits: int = 0
    xss_reflection_hits: int = 0

    redirect_count: int = 0

    def to_dict(self) -> Dict[str, Any]:
        return {
            "status_code": self.status_code,
            "content_length": self.content_length,
            "word_count": self.word_count,
            "has_login_keywords": self.has_login_keywords,
            "has_error_keywords": self.has_error_keywords,
            "sql_error_hits": self.sql_error_hits,
            "xss_reflection_hits": self.xss_reflection_hits,
            "redirect_count": self.redirect_count,
        }


class FeatureExtractor:
    """
    Works with:
    - requests.Response
    - httpx.Response
    - custom dict-like response objects
    """

    LOGIN_KEYWORDS = ("login", "sign in", "password", "otp", "authentication")
    ERROR_KEYWORDS = ("error", "exception", "stack trace", "traceback", "fatal")

    def extract(self, resp: Any) -> ResponseFeatures:
        status_code = int(getattr(resp, "status_code", 0) or 0)

        text = ""
        if hasattr(resp, "text"):
            text = _safe_text(getattr(resp, "text", ""))
        elif isinstance(resp, dict):
            text = _safe_text(resp.get("text") or resp.get("body") or "")

        headers = {}
        if hasattr(resp, "headers"):
            try:
                headers = dict(getattr(resp, "headers", {}) or {})
            except Exception:
                headers = {}
        elif isinstance(resp, dict):
            headers = resp.get("headers") or {}

        # content length
        if "content-length" in {k.lower() for k in headers.keys()}:
            try:
                # find exact key
                for k, v in headers.items():
                    if str(k).lower() == "content-length":
                        content_length = int(v)
                        break
                else:
                    content_length = len(text.encode("utf-8", errors="ignore"))
            except Exception:
                content_length = len(text.encode("utf-8", errors="ignore"))
        else:
            content_length = len(text.encode("utf-8", errors="ignore"))

        word_count = len(re.findall(r"\w+", text))

        lower = text.lower()
        has_login_keywords = int(any(k in lower for k in self.LOGIN_KEYWORDS))
        has_error_keywords = int(any(k in lower for k in self.ERROR_KEYWORDS))

        sql_error_hits = _count_regex(text, _SQL_ERROR_PATTERNS)
        xss_reflection_hits = _count_regex(text, _XSS_REFLECTION_PATTERNS)

        redirect_count = 0
        if hasattr(resp, "history"):
            try:
                redirect_count = len(getattr(resp, "history") or [])
            except Exception:
                redirect_count = 0
        elif isinstance(resp, dict):
            redirect_count = int(resp.get("redirect_count") or 0)

        return ResponseFeatures(
            status_code=status_code,
            content_length=content_length,
            word_count=word_count,
            has_login_keywords=has_login_keywords,
            has_error_keywords=has_error_keywords,
            sql_error_hits=sql_error_hits,
            xss_reflection_hits=xss_reflection_hits,
            redirect_count=redirect_count,
        )

    def extract_from_text(
        self,
        text: str,
        status_code: int = 200,
        headers: Optional[Dict[str, Any]] = None,
    ) -> ResponseFeatures:
        dummy = {"text": text, "status_code": status_code, "headers": headers or {}}
        return self.extract(dummy)
