"""
Simple contributor-level & badge automation.

- Awards 'First contribution' the first time one of a user's destinations is approved.
- Awards 'ten_approved_places' at the 10th approved destination, and bumps contributor_level.
Hooked up from destinations.signals via the post_save signal on Destination (see apps.py `ready()`).
"""
from django.db.models.signals import post_save
from django.dispatch import receiver

from apps.destinations.models import Destination

from .models import Badge, UserBadge

LEVEL_THRESHOLDS = [
    (100, "legend"),
    (25, "pathfinder"),
    (10, "trailblazer"),
    (0, "explorer"),
]


def _sync_contributor_level(user):
    approved_count = user.submitted_destinations.filter(status=Destination.Status.APPROVED).count()
    for threshold, level in LEVEL_THRESHOLDS:
        if approved_count >= threshold:
            if user.contributor_level != level:
                user.contributor_level = level
                user.save(update_fields=["contributor_level"])
            break

    if approved_count >= 1:
        badge, _ = Badge.objects.get_or_create(
            code=Badge.Code.FIRST_CONTRIBUTION, defaults={"name": "First contribution"}
        )
        UserBadge.objects.get_or_create(user=user, badge=badge)

    if approved_count >= 10:
        badge, _ = Badge.objects.get_or_create(
            code=Badge.Code.TEN_APPROVED_PLACES, defaults={"name": "10 approved places"}
        )
        UserBadge.objects.get_or_create(user=user, badge=badge)


@receiver(post_save, sender=Destination)
def on_destination_saved(sender, instance, **kwargs):
    if instance.status == Destination.Status.APPROVED and instance.submitted_by_id:
        _sync_contributor_level(instance.submitted_by)