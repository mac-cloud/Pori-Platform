from rest_framework import serializers

from apps.accounts.serializers import UserPublicSerializer
from apps.locations.serializers import CountySerializer, SubCountySerializer

from .models import Activity, Amenity, Category, Destination, PackingItem, TransportMode


# Lookup / taxonomy serializers

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ("id", "name", "slug", "icon")


class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = ("id", "name", "slug")


class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = ("id", "name", "slug", "icon")


class TransportModeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TransportMode
        fields = ("id", "name")


class PackingItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackingItem
        fields = ("id", "name")


# Destination - list (Explore grid cards)

class DestinationListSerializer(serializers.ModelSerializer):
    cover_photo_url = serializers.SerializerMethodField()
    county = serializers.StringRelatedField()
    categories = CategorySerializer(many=True, read_only=True)

    class Meta:
        model = Destination
        fields = (
            "id",
            "slug",
            "name",
            "county",
            "categories",
            "difficulty",
            "average_rating",
            "review_count",
            "entry_fee",
            "cover_photo_url",
        )

    def get_cover_photo_url(self, obj):
        photo = obj.cover_photo
        request = self.context.get("request")
        if photo and photo.image:
            return request.build_absolute_uri(photo.image.url) if request else photo.image.url
        return None


# Destination - full detail page

class DestinationDetailSerializer(serializers.ModelSerializer):
    county = CountySerializer(read_only=True)
    subcounty = SubCountySerializer(read_only=True)
    categories = CategorySerializer(many=True, read_only=True)
    activities = ActivitySerializer(many=True, read_only=True)
    amenities = AmenitySerializer(many=True, read_only=True)
    transport_modes = TransportModeSerializer(many=True, read_only=True)
    packing_items = PackingItemSerializer(many=True, read_only=True)
    submitted_by = UserPublicSerializer(read_only=True)
    photos = serializers.SerializerMethodField()

    class Meta:
        model = Destination
        fields = (
            "id",
            "slug",
            "name",
            "county",
            "subcounty",
            "categories",
            "description",
            "history",
            "why_visit",
            "latitude",
            "longitude",
            "google_maps_url",
            "nearest_town",
            "distance_from_nairobi_km",
            "altitude_m",
            "how_to_get_there",
            "road_condition",
            "transport_modes",
            "best_season",
            "good_for_sunrise",
            "good_for_sunset",
            "activities",
            "difficulty",
            "entry_fee",
            "parking_fee",
            "camping_fee",
            "guide_fee",
            "amenities",
            "has_wild_animals",
            "has_slippery_rocks",
            "has_flash_floods",
            "has_steep_cliffs",
            "security_notes",
            "emergency_contacts",
            "packing_items",
            "custom_packing_notes",
            "status",
            "submitted_by",
            "average_rating",
            "review_count",
            "views_count",
            "created_at",
            "photos",
        )

    def get_photos(self, obj):
        from apps.media_gallery.serializers import PhotoSerializer

        return PhotoSerializer(
            obj.photos.filter(status="approved"), many=True, context=self.context
        ).data



# Destination - create / update

class DestinationWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = (
            "name",
            "county",
            "subcounty",
            "categories",
            "description",
            "history",
            "why_visit",
            "latitude",
            "longitude",
            "google_maps_url",
            "nearest_town",
            "distance_from_nairobi_km",
            "altitude_m",
            "how_to_get_there",
            "road_condition",
            "transport_modes",
            "best_season",
            "good_for_sunrise",
            "good_for_sunset",
            "activities",
            "difficulty",
            "entry_fee",
            "parking_fee",
            "camping_fee",
            "guide_fee",
            "amenities",
            "has_wild_animals",
            "has_slippery_rocks",
            "has_flash_floods",
            "has_steep_cliffs",
            "security_notes",
            "emergency_contacts",
            "packing_items",
            "custom_packing_notes",
        )

    def create(self, validated_data):
        request = self.context["request"]
        validated_data["submitted_by"] = request.user
        validated_data["status"] = Destination.Status.PENDING
        return super().create(validated_data)


class DestinationModerationSerializer(serializers.ModelSerializer):
    """Used by admins on the moderation dashboard to approve/reject in one call."""

    class Meta:
        model = Destination
        fields = ("status", "rejection_reason")

    def validate_status(self, value):
        if value not in (Destination.Status.APPROVED, Destination.Status.REJECTED):
            raise serializers.ValidationError("Status must be 'approved' or 'rejected'.")
        return value