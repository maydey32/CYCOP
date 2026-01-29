from core.engine import ScanEngine
from core.attacks.sql_injection import SQLInjectionAttack


class DummyResp:
    def __init__(self, text, status_code=200):
        self.text = text
        self.status_code = status_code
        self.headers = {}


class DummySession:
    def get(self, url, headers=None):
        return DummyResp("<html>OK</html>", 200)

    def request(self, method, url, params=None, data=None, headers=None):
        q = ""
        if params:
            q = str(params.get("q", ""))

        if "'" in q:
            return DummyResp("You have an error in your SQL syntax", 200)

        return DummyResp("<html>OK</html>", 200)


def test_engine_runs_attack_and_collects_vulns():
    engine = ScanEngine(attacks=[SQLInjectionAttack()], session=DummySession(), use_ml=False)

    result = engine.scan_urls(
        target="https://example.com",
        urls=["https://example.com/search"],
    )

    assert result.meta["total_urls"] == 1
    assert result.meta["total_vulns"] >= 1
