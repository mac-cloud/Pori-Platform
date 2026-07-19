from django.db.models import F
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from common.mixins import MultiSerializerMixin
from common.permissions import IsAdminOrReadOnly 

from .filters import DestinationFilter
from .models import Activity, Amenity, Category, Destination, PackingItem, TransportMode
from .permissions import CanEditOwnPendingDestination
from .serializers import (
    ActivitySerializer,
    AmenitySerializer,
    CategorySerializer,
    DestinationDetailSerializer,
    DestinationListSerializer,
    DestinationModerationSerializer,
    DestinationWriteSerializer,
    PackingItemSerializer,
    TransportModeSerializer,
)

# Taxonomy viewsets (read-only for everyone, writable by admins)

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = "slug"


class ActivityViewSet(viewsets.ModelViewSet):
    queryset = Activity.objects.all()
    serializer_class = ActivitySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = "slug"


class AmenityViewSet(viewsets.ModelViewSet):
    queryset = Amenity.objects.all()
    serializer_class = AmenitySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = "slug"


class TransportModeViewSet(viewsets.ModelViewSet):
    queryset = TransportMode.objects.all()
    serializer_class = TransportModeSerializer
    permission_classes = [IsAdminOrReadOnly]


class PackingItemViewSet(viewsets.ModelViewSet):
    queryset = PackingItem.objects.all()
    serializer_class = PackingItemSerializer
    permission_classes = [IsAdminOrReadOnly]



# The main Destination viewset

class DestinationViewSet(MultiSerializerMixin, viewsets.ModelViewSet):
    """
    /api/v1/destinations/                 GET (Explore grid, filterable) | POST (Submit hidden gem)
    /api/v1/destinations/<slug>/          GET (Detail page) | PATCH/DELETE (owner while pending, or admin)
    /api/v1/destinations/<slug>/approve/  POST  (admin only)
    /api/v1/destinations/<slug>/reject/   POST  (admin only)
    /api/v1/destinations/featured/        GET   (Home page - featured)
    /api/v1/destinations/trending/        GET   (Home page - trending this week)
    /api/v1/destinations/my-submissions/  GET   (Explorer's own submissions, any status)
    """

    lookup_field = "slug"
    permission_classes = [CanEditOwnPendingDestination]
    filterset_class = DestinationFilter
    search_fields = ["name", "description", "nearest_town", "county__name"]
    ordering_fields = ["created_at", "average_rating", "views_count", "distance_from_nairobi_km", "entry_fee"]

    serializer_class = DestinationDetailSerializer
    serializer_action_map = {
        "list": DestinationListSerializer,
        "featured": DestinationListSerializer,
        "trending": DestinationListSerializer,
        "my_submissions": DestinationListSerializer,
        "create": DestinationWriteSerializer,
        "update": DestinationWriteSerializer,
        "partial_update": DestinationWriteSerializer,
    }

    def get_queryset(self):
        qs = Destination.objects.select_related("county", "subcounty", "submitted_by").prefetch_related(
            "categories", "activities", "amenities", "photos"
        )
        user = self.request.user

        if self.action in ("my_submissions",):
            return qs.filter(submitted_by=user)

        if user.is_authenticated and user.is_staff:
            return qs  # admins see everything, 

        if user.is_authenticated:
            # public approved destinations + the user's own submissions of any status
            from django.db.models import Q

            return qs.filter(Q(status=Destination.Status.APPROVED) | Q(submitted_by=user))

        return qs.filter(status=Destination.Status.APPROVED)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        Destination.objects.filter(pk=instance.pk).update(views_count=F("views_count") + 1)
        instance.refresh_from_db(fields=["views_count"])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def featured(self, request):
        qs = self.get_queryset().filter(status=Destination.Status.APPROVED).order_by("-average_rating")[:8]
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def trending(self, request):
        from datetime import timedelta

        from django.utils import timezone

        since = timezone.now() - timedelta(days=7)
        qs = (
            self.get_queryset()
            .filter(status=Destination.Status.APPROVED, updated_at__gte=since)
            .order_by("-views_count")[:8]
        )
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"], url_path="my-submissions", permission_classes=[permissions.IsAuthenticated])
    def my_submissions(self, request):
        page = self.paginate_queryset(self.get_queryset().order_by("-created_at"))
        serializer = self.get_serializer(page, many=True)
        return self.get_paginated_response(serializer.data)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def approve(self, request, slug=None):
        destination = self.get_object()
        destination.status = Destination.Status.APPROVED
        destination.approved_by = request.user
        destination.rejection_reason = ""
        destination.save(update_fields=["status", "approved_by", "rejection_reason"])
        return Response(DestinationDetailSerializer(destination, context={"request": request}).data)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def reject(self, request, slug=None):
        destination = self.get_object()
        serializer = DestinationModerationSerializer(data={**request.data, "status": Destination.Status.REJECTED})
        serializer.is_valid(raise_exception=True)
        destination.status = Destination.Status.REJECTED
        destination.approved_by = request.user
        destination.rejection_reason = serializer.validated_data.get("rejection_reason", "")
        destination.save(update_fields=["status", "approved_by", "rejection_reason"])
        return Response(DestinationDetailSerializer(destination, context={"request": request}).data)