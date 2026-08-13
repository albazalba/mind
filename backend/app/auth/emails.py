from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from threading import Lock

from app.config import get_settings

_lock = Lock()
_outbox: list["MailMessage"] = []


@dataclass
class MailMessage:
    to: str
    subject: str
    text: str
    created_at: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


TEMPLATES = {
    "verify": (
        "Verify your email",
        "Confirm this email for your MIND account.\n\n{link}\n\nThis link expires in 24 hours. If you did not create an account, ignore this message.",
    ),
    "reset": (
        "Reset your password",
        "A password reset was requested for your MIND account.\n\n{link}\n\nThis link expires in 30 minutes. If you did not request it, you can ignore this message.",
    ),
    "password_changed": (
        "Your password was changed",
        "The password on your MIND account was changed. If this was not you, reset the password immediately and sign out other sessions.",
    ),
    "new_login": (
        "New sign-in detected",
        "Someone signed in to your MIND account. If this was not you, change your password and sign out other devices from Settings → Security.",
    ),
    "email_changed": (
        "Your email address was changed",
        "The sign-in email on your MIND account was changed. If this was not you, contact support using the previous address if you still have access.",
    ),
    "email_change_verify": (
        "Confirm your new email",
        "Confirm this new email for your MIND account.\n\n{link}\n\nThis link expires in 2 hours.",
    ),
    "already_registered": (
        "MIND account reminder",
        "Someone tried to create a MIND account with this email. An account already exists. If this was you, sign in or reset your password. If not, you can ignore this.",
    ),
    "account_deleted": (
        "Your account deletion request",
        "Your MIND account and stored personal conversations were deleted. Scientific knowledge in the library is unchanged.",
    ),
    "mfa_enabled": (
        "Authenticator added",
        "An authenticator app was added to your MIND account.",
    ),
    "mfa_disabled": (
        "Authenticator removed",
        "Authenticator verification was removed from your MIND account.",
    ),
}


def send_mail(to: str, template: str, *, link: str = "") -> None:
    subject, body = TEMPLATES[template]
    text = body.format(link=link)
    message = MailMessage(to=to, subject=subject, text=text)
    with _lock:
        _outbox.append(message)
        _outbox[:] = _outbox[-40:]
    settings = get_settings()
    log_path = Path(__file__).resolve().parents[2] / "data" / "mail.log"
    log_path.parent.mkdir(parents=True, exist_ok=True)
    with log_path.open("a", encoding="utf-8") as handle:
        handle.write(f"{message.created_at}\t{to}\t{subject}\n")
    if settings.email_provider_api_key and settings.smtp_url:
        # Production hook: configure SMTP/API here. Dev writes to the local outbox only.
        return


def recent_outbox(limit: int = 10) -> list[dict]:
    with _lock:
        rows = list(_outbox[-limit:])
    return [{"to": m.to, "subject": m.subject, "text": m.text, "created_at": m.created_at} for m in reversed(rows)]
