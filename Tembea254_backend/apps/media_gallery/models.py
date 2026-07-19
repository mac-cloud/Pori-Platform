from django.conf import settings
from django.db import models


class Photo(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending review"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"

    destination = models.ForeignKey(
        "destinations.Destination", on_delete=models.CASCADE, related_name="photos"
    )
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="photos"
    )
    image = models.ImageField(upload_to="destinations/%Y/%m/")
    caption = models.CharField(max_length=200, blank=True)
    is_cover = models.BooleanField(default=False)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "photos"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Photo #{self.pk} for {self.destination.name}"

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.is_cover and self.status == self.Status.APPROVED:
            # only one cover photo per destination
            Photo.objects.filter(destination=self.destination, is_cover=True).exclude(pk=self.pk).update(
                is_cover=False
            )