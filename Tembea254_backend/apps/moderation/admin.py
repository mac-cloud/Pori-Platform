from django.contrib import admin 


from .models import Report

@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ("destination" "reason", "status", "reported_by", "created_at")
    list_filter = ("status", "reason")
    search_fields = ("destination__name", "description")

    