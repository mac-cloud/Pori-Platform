from django.contrib import admin


from .models import Favorite

@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ("user", "destination", "list-type", "created_at")
    list_filter = ("list_type",)