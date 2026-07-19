from rest_framework import serializers

from .models import Badge, UserBadge



class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        models = Badge 
        fields = ("id", "code", "name", "description", "icon")


class UserBadgeSerializer(serializers.ModelSerializer):
    badge = BadgeSerializer(read_only=True)


    class Meta:
        models = UserBadge
        fields = ("id", "badge", "awarded_at")