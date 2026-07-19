from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrReadOnly(BasePermission):
    """
    Anyone can view books.
    Only staff users can create, update or delete books.
    """

    def has_permission(self, request, view):
        # Allow GET, HEAD and OPTIONS requests
        if request.method in SAFE_METHODS:
            return True

        # Only authenticated staff can modify books
        return (
            request.user.is_authenticated
            and request.user.is_staff
        )