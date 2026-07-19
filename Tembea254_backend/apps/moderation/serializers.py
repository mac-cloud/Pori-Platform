from rest_framework import serializers

from .models import Report


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = (
            "id",
            "destination",
            "reported_by",
            "reason",
            "description",
            "status",
            "resolved_by",
            "resolution_notes",
            "created_at",
            "resolved_at",
        )
        read_only_fields = ("reported_by", "status", "resolved_by", "resolution_notes", "resolved_at")

    def create(self, validated_data):
        validated_data["reported_by"] = self.context["request"].user
        return super().create(validated_data)


class ReportResolveSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = ("status", "resolution_notes")