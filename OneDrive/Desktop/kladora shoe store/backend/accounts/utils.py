from .models import AuditLog


def log_action(user, action, target_model=None, target_id=None, details=None):
    AuditLog.objects.create(
        user=user,
        action=action,
        target_model=target_model,
        target_id=str(target_id) if target_id else None,
        details=details,
    )