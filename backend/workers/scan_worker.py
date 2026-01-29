from __future__ import annotations

import threading
import uuid
from typing import Dict, Optional

from core.context import ScanContext
from core.crawler.crawler import Crawler
from core.engine import ScanEngine
from core.target.scope import Scope
from core.target.validator import validate_target_url
from safeguards.lab_check import ensure_safe_target
from safeguards.exploit_limits import MAX_PAGES
from utils.http_clients import build_session
from utils.logger import get_logger

from core.attacks import (
    SQLInjectionAttack,
    XSSAttack,
    IDORAttack,
    RateLimitAttack,
    AuthFlawsAttack,
)

logger = get_logger("scan_worker")


# In-memory store (replace with DB later)
SCAN_STORE: Dict[str, ScanContext] = {}


def create_scan(target: str) -> ScanContext:
    scan_id = str(uuid.uuid4())
    ctx = ScanContext(scan_id=scan_id, target=target)
    SCAN_STORE[scan_id] = ctx
    return ctx


def get_scan(scan_id: str) -> Optional[ScanContext]:
    return SCAN_STORE.get(scan_id)


def stop_scan(scan_id: str) -> bool:
    ctx = SCAN_STORE.get(scan_id)
    if not ctx:
        return False
    ctx.stop_requested = True
    ctx.status = "stopped"
    return True


def _run_scan(ctx: ScanContext):
    try:
        ctx.start()

        target = validate_target_url(ctx.target)
        ensure_safe_target(target)

        session = build_session(timeout=10)

        scope = Scope(base_url=target)
        crawler = Crawler(session=session, scope=scope, max_pages=MAX_PAGES)

        ctx.current_url = target
        urls = crawler.crawl(target)
        ctx.discovered_urls = urls

        attacks = [
            SQLInjectionAttack(),
            XSSAttack(),
            IDORAttack(),
            RateLimitAttack(),
            AuthFlawsAttack(),
        ]

        engine = ScanEngine(attacks=attacks, session=session, use_ml=True)

        # scan discovered urls
        total = max(len(urls), 1)
        for i, url in enumerate(urls, start=1):
            if ctx.stop_requested:
                ctx.stop()
                return

            ctx.current_url = url
            ctx.progress = round((i - 1) * 100 / total, 2)

            res = engine.scan_urls(target=target, urls=[url])

            ctx.scanned_urls.append(url)
            for v in res.vulnerabilities:
                ctx.add_vulnerability(v)

        ctx.progress = 100.0
        ctx.finish()

    except Exception as e:
        logger.exception("Scan failed")
        ctx.fail(str(e))


def start_scan_async(target: str) -> ScanContext:
    ctx = create_scan(target)

    t = threading.Thread(target=_run_scan, args=(ctx,), daemon=True)
    t.start()

    return ctx
