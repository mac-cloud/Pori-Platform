from django.contrib import admin
from django.utils.html import format_html

from .models import Photo


@admin.register(Photo)
class PhotoAdmin(admin.ModelAdmin):
    list_display = ("thumbnail", "id", "destination", "uploaded_by", "status", "is_cover", "created_at")
    list_filter = ("status", "is_cover")
    search_fields = ("destination__name", "caption")
    actions = ["approve_photos", "reject_photos"]
    readonly_fields = ("thumbnail",)

    @admin.display(description="Preview")
    def thumbnail(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:60px;border-radius:4px;" />', obj.image.url)
        return "—"

    @admin.action(description="Approve selected photos")
    def approve_photos(self, request, queryset):
        queryset.update(status="approved")

    @admin.action(description="Reject selected photos")
    def reject_photos(self, request, queryset):
        queryset.update(status="rejected")