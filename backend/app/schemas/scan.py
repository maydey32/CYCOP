from pydantic import BaseModel, HttpUrl
from typing import List, Optional

class ScanRequest(BaseModel):
    target: HttpUrl
    scan_types: Optional[List[str]] = None  # e.g. ["xss", "sqli"]

class ScanResponse(BaseModel):
    scan_id: str
    status: str
