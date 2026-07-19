from rest_framework import serializers

from.models import County, SubCounty


class SubCountySerializer(serializers.ModelSerializer):
    class Meta:
        model = SubCounty
        field = ("id", "name", "slug", "county")


class CountySerializer(serializers.ModelSerializer):
    subcouties = SubCountySerializer(many=True, read_only=True)
    destinations_count = serializers.IntegerField(read_only=True, default=0)

    class Meta: 
        model = County
        fields = ("id", "name", "slug", "subcounties", "destinations_count")