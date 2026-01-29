from core.target.scope import Scope
from core.crawler.crawler import Crawler


class DummyResp:
    def __init__(self, text, status_code=200):
        self.text = text
        self.status_code = status_code
        self.headers = {}


class DummySession:
    def __init__(self, pages):
        self.pages = pages

    def get(self, url, headers=None):
        return DummyResp(self.pages.get(url, ""), 200)


def test_crawler_discovers_internal_links():
    base = "https://example.com"

    pages = {
        "https://example.com": '<a href="/a">A</a> <a href="/b">B</a>',
        "https://example.com/a": '<a href="/c">C</a>',
        "https://example.com/b": "<p>Done</p>",
        "https://example.com/c": "<p>Done</p>",
    }

    scope = Scope(base_url=base)
    crawler = Crawler(session=DummySession(pages), scope=scope, max_pages=10)

    urls = crawler.crawl(base)

    assert "https://example.com" in urls
    assert "https://example.com/a" in urls
    assert "https://example.com/b" in urls
    assert "https://example.com/c" in urls
