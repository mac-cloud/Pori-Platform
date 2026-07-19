from django.conf import settings
from django.db import models 


class Badge(models.Model):


    class Code(models.TextChoices):
        FIRST_CONTRIBUTION = "first_contribution", "First contribution"
        TEN_APPROVED_PLACES = "ten_approved_places", "10 approved places"
        HUNDRED_LIKES = "hundred_likes", "100 likes"
        TOP_PHOTOGRAPHER = "top_photographer", "Top photographer"


    code = models.CharField(max_length=30, choices=Code.choices, unique=True)
    name = models.CharField(max_length=80)
    description = models.CharField(max_length=200, blank=True)
    icon = models.CharField(max_length=50, blank=True)


    class Meta:
        db_table = "badges"

    def __str__(self):
        return self.name         
    

class UserBadge(models.Models):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="earned_badges")
    badge = models.ForeignKey(Badge, on_delete=models.CASCADE, related_name="awarded_to")
    awarded_at = models.DateTimeField(auto_now_Add=True) 

    class Meta:
        db_table = "user_badge"
        unique_together = ("user", "badge")
        ordering = ["-awarded_at"]

    def __str__(self):
        return f"{self.username} earned {self.badge.name}"       