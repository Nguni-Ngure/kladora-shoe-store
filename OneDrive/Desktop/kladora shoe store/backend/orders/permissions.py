from rest_framework.permissions import BasePermission


class IsFounderAdmin(BasePermission):
    """
    Grants access only to logged-in founder_admin accounts (you and Morgan).
    Used on every admin-only endpoint: all-orders list, order status
    updates, and sales analytics. Customers never hit these endpoints at
    all since they never log in.
    """
    message = "Founder access only."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and getattr(user, "role", None) == "founder_admin")