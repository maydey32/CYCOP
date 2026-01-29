from __future__ import annotations

from html.parser import HTMLParser
from typing import List, Set, Tuple


class LinkFormParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links: Set[str] = set()
        self.forms: List[Tuple[str, str]] = []  # (action, method)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if tag == "a":
            href = attrs.get("href")
            if href:
                self.links.add(href)

        if tag == "form":
            action = attrs.get("action", "")
            method = (attrs.get("method", "GET") or "GET").upper()
            self.forms.append((action, method))
