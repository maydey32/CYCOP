from __future__ import annotations

from dataclasses import dataclass
from urllib.parse import urlparse, urljoin


@dataclass
class Scope:
    base_url: str
    allow_subdomains: bool = False

    def normalize(self, url: str) -> str:
        return url.split("#")[0].strip()

    def is_in_scope(self, url: str) -> bool:
        try:
            b = urlparse(self.base_url)
            u = urlparse(url)
        except Exception:
            return False

        if not u.scheme.startswith("http"):
            return False

        if self.allow_subdomains:
            return (u.hostname or "").endswith(b.hostname or "")
        return (u.hostname or "") == (b.hostname or "")

    def join(self, path: str) -> str:
        return urljoin(self.base_url, path)
