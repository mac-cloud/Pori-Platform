from django.contrib import admin

from .models import Activity, Amenity, Category, Destination, PackingItem, TransportMode


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Amenity)
class AmenityAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(TransportMode)
class TransportModeAdmin(admin.ModelAdmin):
    list_display = ("name",)


@admin.register(PackingItem)
class PackingItemAdmin(admin.ModelAdmin):
    list_display = ("name",)


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "county",
        "status",
        "difficulty",
        "average_rating",
        "review_count",
        "submitted_by",
        "created_at",
    )
    list_editable = ("status",)
    list_filter = ("status", "difficulty", "county", "road_condition")
    search_fields = ("name", "description", "nearest_town")
    filter_horizontal = ("categories", "activities", "amenities", "transport_modes", "packing_items")
    readonly_fields = ("average_rating", "review_count", "views_count", "created_at", "updated_at")
    actions = ["approve_destinations", "reject_destinations"]
    list_per_page = 25

    fieldsets = (
        ("Basic information", {"fields": ("name", "slug", "county", "subcounty", "categories")}),
        ("About", {"fields": ("description", "history", "why_visit")}),
        (
            "Location",
            {
                "fields": (
                    "latitude",
                    "longitude",
                    "google_maps_url",
                    "nearest_town",
                    "distance_from_nairobi_km",
                    "altitude_m",
                )
            },
        ),
        ("How to get there", {"fields": ("how_to_get_there", "road_condition", "transport_modes")}),
        ("Best time to visit", {"fields": ("best_season", "good_for_sunrise", "good_for_sunset")}),
        ("Activities & difficulty", {"fields": ("activities", "difficulty")}),
        ("Costs (KES)", {"fields": ("entry_fee", "parking_fee", "camping_fee", "guide_fee")}),
        ("Amenities", {"fields": ("amenities",)}),
        (
            "Safety",
            {
                "fields": (
                    "has_wild_animals",
                    "has_slippery_rocks",
                    "has_flash_floods",
                    "has_steep_cliffs",
                    "security_notes",
                    "emergency_contacts",
                )
            },
        ),
        ("Packing list", {"fields": ("packing_items", "custom_packing_notes")}),
        (
            "Moderation",
            {"fields": ("status", "submitted_by", "approved_by", "rejection_reason")},
        ),
        ("Stats", {"fields": ("average_rating", "review_count", "views_count", "created_at", "updated_at")}),
    )

    @admin.action(description="Approve selected destinations")
    def approve_destinations(self, request, queryset):
        queryset.update(status="approved", approved_by=request.user)

    @admin.action(description="Reject selected destinations")
    def reject_destinations(self, request, queryset):
        queryset.update(status="rejected", approved_by=request.user)