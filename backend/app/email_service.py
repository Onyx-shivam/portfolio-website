import logging
from html import escape

import httpx

from .config import get_settings

log = logging.getLogger("portfolio.email")
BREVO_URL = "https://api.brevo.com/v3/smtp/email"


def _send(payload: dict) -> None:
    """Send one email through Brevo. Never raises: the message is already saved in the database."""
    settings = get_settings()
    try:
        response = httpx.post(
            BREVO_URL,
            json=payload,
            headers={"api-key": settings.brevo_api_key, "accept": "application/json"},
            timeout=15,
        )
        response.raise_for_status()
    except httpx.HTTPError as exc:
        log.error("Email send failed: %s", exc)


def _paragraphs(text: str) -> str:
    return escape(text).replace("\n", "<br>")


def send_contact_emails(name: str, email: str, subject: str, message: str) -> None:
    settings = get_settings()
    if not (settings.brevo_api_key and settings.mail_sender_email and settings.notify_email):
        log.warning("Email not configured (BREVO_API_KEY, MAIL_SENDER_EMAIL, NOTIFY_EMAIL). Skipping.")
        return

    clean_subject = " ".join(subject.split())
    sender = {"name": settings.mail_sender_name, "email": settings.mail_sender_email}

    # 1) Notification to you. Reply-To is the visitor, so pressing Reply answers them directly.
    _send(
        {
            "sender": sender,
            "to": [{"email": settings.notify_email}],
            "replyTo": {"email": email, "name": name},
            "subject": f"New portfolio message: {clean_subject}",
            "htmlContent": (
                "<h2>New message from your portfolio</h2>"
                f"<p><strong>Name:</strong> {escape(name)}</p>"
                f"<p><strong>Email:</strong> {escape(email)}</p>"
                f"<p><strong>Subject:</strong> {escape(clean_subject)}</p>"
                f"<hr><p>{_paragraphs(message)}</p>"
            ),
        }
    )

    # 2) Confirmation to the visitor.
    if settings.send_confirmation:
        _send(
            {
                "sender": sender,
                "to": [{"email": email, "name": name}],
                "replyTo": {"email": settings.notify_email},
                "subject": "Thanks for reaching out, I received your message",
                "htmlContent": (
                    f"<p>Hi {escape(name)},</p>"
                    "<p>Thank you for contacting me. I received your message and will reply soon.</p>"
                    f"<p><strong>Your message ({escape(clean_subject)}):</strong></p>"
                    f"<blockquote>{_paragraphs(message)}</blockquote>"
                    "<p>Regards,<br>Shivam Chavhan</p>"
                ),
            }
        )