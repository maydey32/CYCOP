from __future__ import annotations

import os
from urllib.parse import urlparse


class LabCheckError(ValueError):
    pass


SAFE_KEYWORDS = [
    "localhost",
    "127.0.0.1",
    "test",
    "staging",
    "demo",
    "sandbox",
    "lab",
]


def ensure_safe_target(url: str) -> None:
    """
    Safety gate.

    By default it allows only lab/test/staging targets.
    To allow ALL public targets set:
        SAFE_MODE=0
    in your environment or .env file.
    """
    safe_mode = os.getenv("SAFE_MODE", "1").strip().lower()  # default ON
    if safe_mode in {"0", "false", "off", "no"}:
        return  # allow everything

    p = urlparse(url)
    host = (p.hostname or "").lower()

    if any(k in host for k in SAFE_KEYWORDS):
        return

    raise LabCheckError(
        "Target blocked by safety policy. Only lab/test/staging targets are allowed. "
        "Set SAFE_MODE=0 to allow public targets."
    )
