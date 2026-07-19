from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User 


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "email", "contributor_level", "is_verified_contributor", "is_staff", "date_joined")
    list_filter = ("contributor_level", "is_verified_contributor", "is_staff", "is_active")
    search_fields = ("username", "email")
    fieldsets = BaseUserAdmin.fieldsets + (
        (
            "Explorer profile",
            {
                "fields": (
                    "avatar",
                    "bio",
                    "phone_number",
                    "home_county",
                    "contributor_level",
                    "is_verified_contributor"
                )
            },
        ),
    )
 










