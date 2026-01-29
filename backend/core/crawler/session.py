from __future__ import annotations

from typing import Any, Dict, Optional

import requests


class HTTPSession:
    """
    Wrapper over requests.Session so rest of code stays consistent.
    """

    def __init__(self, timeout: int = 10, headers: Optional[Dict[str, str]] = None):
        self.timeout = timeout
        self.s = requests.Session()
        if headers:
            self.s.headers.update(headers)

    def request(self, method: str, url: str, **kwargs: Any):
        kwargs.setdefault("timeout", self.timeout)
        return self.s.request(method=method, url=url, **kwargs)

    def get(self, url: str, **kwargs: Any):
        kwargs.setdefault("timeout", self.timeout)
        return self.s.get(url, **kwargs)

    def post(self, url: str, **kwargs: Any):
        kwargs.setdefault("timeout", self.timeout)
        return self.s.post(url, **kwargs)
