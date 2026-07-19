from django.db.models import Avg, Count
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from .models import Review


def _recalculate(destination):
    stats = destination.reviews.aggregate(avg=Avg("rating"), count=Count("id"))
    destination.average_rating = round(stats["avg"] or 0, 2)
    destination.review_count = stats["count"] or 0
    destination.save(update_fields=["average_rating", "review_count"])


@receiver(post_save, sender=Review)
def update_rating_on_save(sender, instance, **kwargs):
    _recalculate(instance.destination)


@receiver(post_delete, sender=Review)
def update_rating_on_delete(sender, instance, **kwargs):
    _recalculate(instance.destination)