from django.conf import settings
from django.db import models


class Report(models.Model):
    class Reason(models.TextChoices):
        INCORRECT_INFO = "incorrect_info", "Incorrect information"
        OUTDATED = "outdated", "Outdated details"
        INAPPROPRIATE_PHOTO = "inappropriate_photo", "Inappropriate photo"
        SPAM = "spam", "Spam"
        SAFETY_CONCERN = "safety_concern", "Safety concern not listed"
        OTHER = "other", "Other"

    class Status(models.TextChoices):
        OPEN = "open", "Open"
        IN_REVIEW = "in_review", "In review"
        RESOLVED = "resolved", "Resolved"
        DISMISSED = "dismissed", "Dismissed"

    destination = models.ForeignKey(
        "destinations.Destination", on_delete=models.CASCADE, related_name="reports"
    )
    reported_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="reports_filed"
    )
    reason = models.CharField(max_length=25, choices=Reason.choices)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.OPEN)
    resolved_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="reports_resolved",
    )
    resolution_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    resolved_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "reports"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Report on {self.destination.name} ({self.get_reason_display()})"