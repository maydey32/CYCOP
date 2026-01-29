from fastapi import APIRouter

router = APIRouter()

@router.get("/{scan_id}")
def get_report(scan_id: str):
    return {
        "scan_id": scan_id,
        "status": "pending",
        "vulnerabilities": []
    }
