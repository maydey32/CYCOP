from __future__ import annotations

import time
from contextlib import contextmanager
from typing import Dict, Generator


@contextmanager
def timer(meta: Dict, key: str) -> Generator[None, None, None]:
    start = time.time()
    try:
        yield
    finally:
        meta[key] = round(time.time() - start, 4)
