from __future__ import annotations

from typing import Dict, Optional

from core.crawler.session import HTTPSession
from core.payloads.common import DEFAULT_HEADERS


def build_session(
    *,
    timeout: int = 10,
    headers: Optional[Dict[str, str]] = None,
) -> HTTPSession:
    merged = dict(DEFAULT_HEADERS)
    if headers:
        merged.update(headers)

    return HTTPSession(timeout=timeout, headers=merged)
