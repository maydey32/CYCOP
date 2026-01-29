from __future__ import annotations

from urllib.parse import urlparse


class TargetValidationError(ValueError):
    pass


def validate_target_url(url: str) -> str:
    if not url or not isinstance(url, str):
        raise TargetValidationError("Target URL is empty")

    url = url.strip()

    if not (url.startswith("http://") or url.startswith("https://")):
        raise TargetValidationError("Target URL must start with http:// or https://")

    p = urlparse(url)
    if not p.netloc:
        raise TargetValidationError("Invalid URL (missing domain)")

    # basic blocklist
    host = (p.hostname or "").lower()
    if host in {"localhost", "127.0.0.1", "0.0.0.0"}:
        raise TargetValidationError("Localhost targets are not allowed")

    return url
