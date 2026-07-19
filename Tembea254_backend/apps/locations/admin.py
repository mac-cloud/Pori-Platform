from django.contrib import admin

from .models import County, SubCounty


class SubCountyInline(admin.TabularInline):
    model = SubCounty
    extra = 1


@admin.register(County)
class CountyAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    inlines = [SubCountyInline]    


@admin.register(SubCounty)
class SubCountyAdmin(admin.ModelAdmin):
    list_display = ("name", "county")
    list_filter = ("county",)














