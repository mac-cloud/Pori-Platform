import django_filters as filters

from .models import Destination


class DestinationFilter(filters.FilterSet):
    county = filters.CharFilter(field_name="county__slug", lookup_expr="iexact")
    subcounty = filters.CharFilter(field_name="subcounty__slug", lookup_expr="iexact")
    category = filters.CharFilter(field_name="categories__slug", lookup_expr="iexact")
    activity = filters.CharFilter(field_name="activities__slug", lookup_expr="iexact")
    difficulty = filters.CharFilter(field_name="difficulty", lookup_expr="iexact")
    road_condition = filters.CharFilter(field_name="road_condition", lookup_expr="iexact")

    # quick filter chips from the spec: Camping / Swimming / Waterfall / Forest / Road trip
    camping = filters.BooleanFilter(method="filter_camping")
    swimming = filters.BooleanFilter(method="filter_swimming")

    max_entry_fee = filters.NumberFilter(field_name="entry_fee", lookup_expr="lte")
    free_entry = filters.BooleanFilter(method="filter_free_entry")

    min_rating = filters.NumberFilter(field_name="average_rating", lookup_expr="gte")

    class Meta:
        model = Destination
        fields = [
            "county",
            "subcounty",
            "category",
            "activity",
            "difficulty",
            "road_condition",
            "camping",
            "swimming",
            "max_entry_fee",
            "free_entry",
            "min_rating",
        ]

    def filter_camping(self, queryset, name, value):
        if value:
            return queryset.filter(amenities__slug="camping").distinct()
        return queryset

    def filter_swimming(self, queryset, name, value):
        if value:
            return queryset.filter(activities__slug="swimming").distinct()
        return queryset

    def filter_free_entry(self, queryset, name, value):
        if value:
            return queryset.filter(entry_fee__isnull=True) | queryset.filter(entry_fee=0)
        return queryset