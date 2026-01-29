from __future__ import annotations

from collections import deque
from typing import Any, Dict, List, Optional, Set
from urllib.parse import urljoin

from core.crawler.html_parser import LinkFormParser
from core.target.scope import Scope


class Crawler:
    """
    Simple BFS crawler:
    - starts from base url
    - collects internal links
    - stops at max_pages
    """

    def __init__(
        self,
        *,
        session: Any,
        scope: Scope,
        max_pages: int = 30,
        headers: Optional[Dict[str, str]] = None,
    ):
        self.session = session
        self.scope = scope
        self.max_pages = max_pages
        self.headers = headers or {}

    def crawl(self, start_url: str) -> List[str]:
        visited: Set[str] = set()
        q = deque([start_url])

        discovered: List[str] = []

        while q and len(visited) < self.max_pages:
            url = q.popleft()
            url = self.scope.normalize(url)

            if url in visited:
                continue
            if not self.scope.is_in_scope(url):
                continue

            visited.add(url)
            discovered.append(url)

            try:
                r = self.session.get(url, headers=self.headers)
                html = getattr(r, "text", "") or ""
            except Exception:
                continue

            parser = LinkFormParser()
            try:
                parser.feed(html)
            except Exception:
                continue

            # add links
            for link in parser.links:
                full = urljoin(url, link)
                full = self.scope.normalize(full)
                if full not in visited and self.scope.is_in_scope(full):
                    q.append(full)

            # add forms actions as urls too
            for action, _method in parser.forms:
                if not action:
                    continue
                full = urljoin(url, action)
                full = self.scope.normalize(full)
                if full not in visited and self.scope.is_in_scope(full):
                    q.append(full)

        return discovered
