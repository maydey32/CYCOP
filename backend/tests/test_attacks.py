from core.attacks.sql_injection import SQLInjectionAttack
from core.attacks.xss import XSSAttack


class DummyResp:
    def __init__(self, text, status_code=200):
        self.text = text
        self.status_code = status_code
        self.headers = {}


class DummySession:
    def request(self, method, url, params=None, data=None, headers=None):
        q = ""
        if params:
            q = str(params.get("q", ""))

        # SQLi error simulation
        if "'" in q or "OR" in q:
            return DummyResp("You have an error in your SQL syntax", 200)

        # XSS reflection simulation
        if "<script>" in q or "onerror" in q or "<svg" in q:
            return DummyResp(f"<html>{q}</html>", 200)

        return DummyResp("<html>OK</html>", 200)


def test_sqli_attack_detects_sql_error():
    atk = SQLInjectionAttack()
    session = DummySession()

    res = atk.run(url="https://example.com/search", session=session)

    assert len(res.vulnerabilities) >= 1
    assert res.vulnerabilities[0].attack_type == "sqli"


def test_xss_attack_detects_reflection():
    atk = XSSAttack()
    session = DummySession()

    res = atk.run(url="https://example.com/search", session=session)

    assert len(res.vulnerabilities) >= 1
    assert res.vulnerabilities[0].attack_type == "xss"
