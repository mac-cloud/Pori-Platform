from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from common.mixins import MultiSerializerMixin

from .models import Photo
from .serializers import PhotoSerializer, PhotoUploadSerializer


class PhotoViewSet(MultiSerializerMixin, viewsets.ModelViewSet):
    """
    /api/v1/photos/                  GET (approved photos, filter by ?destination=<id>) | POST upload
    /api/v1/photos/<id>/approve/     POST (admin)
    /api/v1/photos/<id>/reject/      POST (admin)
    """

    filterset_fields = ["destination", "status", "uploaded_by"]
    serializer_class = PhotoSerializer
    serializer_action_map = {"create": PhotoUploadSerializer}

    def get_permissions(self):
        if self.action in ("create",):
            return [permissions.IsAuthenticated()]
        if self.action in ("update", "partial_update", "destroy", "approve", "reject"):
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_queryset(self):
        qs = Photo.objects.select_related("destination", "uploaded_by")
        user = self.request.user
        if user.is_authenticated and user.is_staff:
            return qs
        if user.is_authenticated:
            from django.db.models import Q

            return qs.filter(Q(status=Photo.Status.APPROVED) | Q(uploaded_by=user))
        return qs.filter(status=Photo.Status.APPROVED)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def approve(self, request, pk=None):
        photo = self.get_object()
        photo.status = Photo.Status.APPROVED
        photo.save(update_fields=["status"])
        return Response(PhotoSerializer(photo, context={"request": request}).data)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def reject(self, request, pk=None):
        photo = self.get_object()
        photo.status = Photo.Status.REJECTED
        photo.save(update_fields=["status"])
        return Response(PhotoSerializer(photo, context={"request": request}).data)