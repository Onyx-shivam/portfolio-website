import time
from collections import defaultdict, deque

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..email_service import send_contact_emails
from ..models import ContactMessage
from ..schemas import ContactIn, ContactOut

router = APIRouter(prefix="/api", tags=["contact"])

# Simple protection against spam: at most 5 messages per hour from one IP address.
RATE_LIMIT = 5
RATE_WINDOW_SECONDS = 3600
_hits: dict[str, deque[float]] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _rate_limited(ip: str) -> bool:
    now = time.time()
    hits = _hits[ip]
    while hits and now - hits[0] > RATE_WINDOW_SECONDS:
        hits.popleft()
    if len(hits) >= RATE_LIMIT:
        return True
    hits.append(now)
    return False


@router.post("/contact", response_model=ContactOut, status_code=status.HTTP_201_CREATED)
def submit_contact(
    payload: ContactIn,
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    if payload.website:  # honeypot filled: pretend success, store and send nothing
        return ContactOut(success=True, detail="Message received.")

    if _rate_limited(_client_ip(request)):
        raise HTTPException(status_code=429, detail="Too many messages. Please try again later.")

    db.add(
        ContactMessage(
            name=payload.name,
            email=payload.email,
            subject=payload.subject,
            message=payload.message,
        )
    )
    db.commit()

    # Emails go out after the response, so the visitor never waits for them.
    background_tasks.add_task(
        send_contact_emails,
        name=payload.name,
        email=payload.email,
        subject=payload.subject,
        message=payload.message,
    )
    return ContactOut(success=True, detail="Message received. Thank you!")


# first change 

# from fastapi import APIRouter, Depends, status
# from sqlalchemy.orm import Session

# from ..database import get_db
# from ..models import ContactMessage
# from ..schemas import ContactIn, ContactOut

# router = APIRouter(prefix="/api", tags=["contact"])


# @router.post("/contact", response_model=ContactOut, status_code=status.HTTP_201_CREATED)
# def submit_contact(payload: ContactIn, db: Session = Depends(get_db)):
#     if payload.website:  # honeypot filled: pretend success, store nothing
#         return ContactOut(success=True, detail="Message received.")
#     db.add(
#         ContactMessage(
#             name=payload.name,
#             email=payload.email,
#             subject=payload.subject,
#             message=payload.message,
#         )
#     )
#     db.commit()
#     return ContactOut(success=True, detail="Message received. Thank you!")
