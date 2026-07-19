from django.conf import settings
from django.db import models


class Favorite(models.Model):
    class ListType(models.TextChoices):
        WISHLIST = "wishlist", "Wishlist"
        VISITED = "visited", "Visited"
        PLANNING = "planning", "Planning"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favorites")
    destination = models.ForeignKey(
        "destinations.Destination", on_delete=models.CASCADE, related_name="favorited_by"
    )
    list_type = models.CharField(max_length=10, choices=ListType.choices, default=ListType.WISHLIST)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "favorites"
        ordering = ["-created_at"]
        unique_together = ("user", "destination")

    def __str__(self):
        return f"{self.user.username} -> {self.destination.name} ({self.list_type})"