from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ("id", "username", "email", "password", "password_confirm", "first_name", "last_name")

    def validate(self, attrs):
        if attrs["password"] != attrs.pop("password_confirm"):
            raise serializers.ValidationError({"password_confirm": "Passwords do not match."})
        return attrs

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class UserPublicSerializer(serializers.ModelSerializer):
    """Lightweight representation used when nested inside destinations/reviews/photos."""

    class Meta:
        model = User
        fields = ("id", "username", "avatar", "contributor_level", "is_verified_contributor")


class UserProfileSerializer(serializers.ModelSerializer):
    """Full profile, including contribution stats, for /me/ and public profile pages."""

    destinations_count = serializers.SerializerMethodField()
    reviews_count = serializers.SerializerMethodField()
    photos_count = serializers.SerializerMethodField()
    badges = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "avatar",
            "bio",
            "phone_number",
            "home_county",
            "contributor_level",
            "is_verified_contributor",
            "date_joined",
            "destinations_count",
            "reviews_count",
            "photos_count",
            "badges",
        )
        read_only_fields = ("email", "contributor_level", "is_verified_contributor", "date_joined")

    def get_destinations_count(self, obj):
        return obj.submitted_destinations.filter(status="approved").count()

    def get_reviews_count(self, obj):
        return obj.reviews.count()

    def get_photos_count(self, obj):
        return obj.photos.filter(status="approved").count()

    def get_badges(self, obj):
        from apps.gamification.serializers import UserBadgeSerializer

        return UserBadgeSerializer(obj.earned_badges.select_related("badge"), many=True).data