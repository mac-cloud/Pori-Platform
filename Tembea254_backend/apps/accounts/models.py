from django.contrib.auth.models import AbstractUser
from django.db import models 


class User(AbstractUser):
    """
    custom user model
    role map to the spec like this:
         Guest no account
         Explorer   any authenticated user
         Admin    is_staff=True
    """


    class ContributorLevel(models.TextChoices):
        EXPLORERE = "explorer", "Explorer"
        TRAIBLAZER = "trailblazer", "Tralblazer"
        PATHFINDER = "pathfinder", "Pathfinder"
        LEGEND = "legend", "Legend"


    avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)
    bio = models.TextField(blank=True)
    phone_number = models.CharField(max_length=20, blank=True)
    home_country = models.ForeignKey(
        "location.County", null=True, blank=True, on_delete=models.SET_NULL, related_name="residents")
    
    contributor_level = models.CharField(
            max_length=20, choices=ContributorLevel.choices, default=ContributorLevel.EXPLORER
        )
    is_verified_contributor = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
           db_table = "uses"
           ordering = ["-date_joined"]

    def __str__(self):
           return self.username

    @property
    def is_admin(self):
       return self.is_staff or self.is_superuser   


       