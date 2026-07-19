from rest_framework import serializers

from apps.destinations.serializers import DestinationDetailSerializer

from .models import Favorite


class FavoritesSerializer(serializers.ModelSerializer):
    destination_detail = DestinationDetailSerializer(source="destination", read_only=True)


    class Meta: 
        model = Favorite
        fields = ("id", "destination", "destination_detail", "list_type", "notes", "created_at")

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)    