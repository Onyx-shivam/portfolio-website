from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

router = APIRouter(prefix="/api", tags=["resume"])

RESUME_PATH = Path(__file__).resolve().parents[2] / "static" / "resume.pdf"


@router.get("/resume")
def download_resume():
    if not RESUME_PATH.exists():
        raise HTTPException(status_code=404, detail="Resume not uploaded yet.")
    return FileResponse(RESUME_PATH, media_type="application/pdf", filename="Shivam_Chavhan_Resume.pdf")
