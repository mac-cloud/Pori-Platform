from rest_framework import serializers

from apps.accounts.serializers import UserPublicSerializer

from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    user = UserPublicSerializer(read_only=True)

    class Meta:
        model = Review
        fields = (
            "id",
            "destination",
            "user",
            "rating",
            "comment",
            "tips",
            "visited_date",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("user",)

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)

    def validate(self, attrs):
        request = self.context["request"]
        destination = attrs.get("destination") or getattr(self.instance, "destination", None)
        if self.instance is None and Review.objects.filter(destination=destination, user=request.user).exists():
            raise serializers.ValidationError("You have already reviewed this destination.")
        return attrs