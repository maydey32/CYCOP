from __future__ import annotations

import time
from dataclasses import dataclass


@dataclass
class RateGuard:
    """
    Simple rate limiter for scanner requests.
    """
    min_delay_sec: float = 0.1
    _last_time: float = 0.0

    def wait(self):
        now = time.time()
        diff = now - self._last_time
        if diff < self.min_delay_sec:
            time.sleep(self.min_delay_sec - diff)
        self._last_time = time.time()
