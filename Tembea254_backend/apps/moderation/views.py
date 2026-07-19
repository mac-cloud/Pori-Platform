from django.utils import timezone
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Report
from .serializers import ReportResolveSerializer, ReportSerializer


class ReportViewSet(viewsets.ModelViewSet):
   

    serializer_class = ReportSerializer
    filterset_fields = ["status", "reason", "destination"]

    def get_permissions(self):
        if self.action == "create":
            return [permissions.IsAuthenticated()]
        return [permissions.IsAdminUser()]

    def get_queryset(self):
        return Report.objects.select_related("destination", "reported_by", "resolved_by")

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def resolve(self, request, pk=None):
        report = self.get_object()
        serializer = ReportResolveSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        report.status = serializer.validated_data["status"]
        report.resolution_notes = serializer.validated_data.get("resolution_notes", "")
        report.resolved_by = request.user
        report.resolved_at = timezone.now()
        report.save(update_fields=["status", "resolution_notes", "resolved_by", "resolved_at"])
        return Response(ReportSerializer(report).data)