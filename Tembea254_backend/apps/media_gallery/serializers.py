from rest_framework import serializers

from apps.accounts.serializers import UserPublicSerializer

from .models import Photo


class PhotoSerializer(serializers.ModelSerializer):
    uploaded_by = UserPublicSerializer(read_only=True)

    class Meta:
        model = Photo
        fields = ("id", "destination", "uploaded_by", "image", "caption", "is_cover", "status", "created_at")
        read_only_fields = ("status", "uploaded_by")


class PhotoUploadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Photo
        fields = ("destination", "image", "caption", "is_cover")

    def create(self, validated_data):
        validated_data["uploaded_by"] = self.context["request"].user
        return super().create(validated_data)