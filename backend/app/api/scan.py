from __future__ import annotations

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from workers.scan_worker import start_scan_async, get_scan, stop_scan

router = APIRouter(prefix="/scan", tags=["Scan"])


class StartScanRequest(BaseModel):
    target: str


@router.post("/start")
def start_scan(req: StartScanRequest):
    ctx = start_scan_async(req.target)
    return {"scan_id": ctx.scan_id, "status": ctx.status}


@router.get("/status/{scan_id}")
def scan_status(scan_id: str):
    ctx = get_scan(scan_id)
    if not ctx:
        raise HTTPException(status_code=404, detail="Scan not found")
    return ctx.to_dict()


@router.post("/stop/{scan_id}")
def scan_stop(scan_id: str):
    ok = stop_scan(scan_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Scan not found")
    return {"scan_id": scan_id, "stopped": True}
