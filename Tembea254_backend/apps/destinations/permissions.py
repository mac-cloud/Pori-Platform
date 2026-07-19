from rest_framework import permissions


class CanEditOwnPendingDestination(permissions.BasePermission):
    """
    - Anyone can read approved destinations.
    - The submitter can read/edit/delete their own destination only while it's still 'pending'.
    - Admins (is_staff) can do anything.
    """

    def has_object_permission(self, request, view, obj):
        if request.user and request.user.is_staff:
            return True

        if request.method in permissions.SAFE_METHODS:
            return obj.status == "approved" or obj.submitted_by_id == getattr(request.user, "id", None)

        return obj.submitted_by_id == getattr(request.user, "id", None) and obj.status == "pending"