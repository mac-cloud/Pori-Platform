from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Object-level permission: only the owner of an object may edit/delete it."""

    owner_field = "user"

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        owner = getattr(obj, self.owner_field, None)
        return owner == request.user


class IsAdminOrReadOnly(permissions.BasePermission):
    """Anyone can read; only staff/admin users can write."""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class IsExplorerOrAdmin(permissions.BasePermission):
    """Requires an authenticated, non-guest account (i.e. any logged-in user)."""

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)