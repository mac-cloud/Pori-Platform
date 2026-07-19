from django.conf import settings 
from django.db import models 
from django.utils.text import slugify

class Category(models.Model):
     """Hiking, Waterfalls, Camping, Caves, Forests, Lakes, Viewpoints, Beaches, ..."""


     name = models.CharField(max_length=60, unique=True)
     slug = models.SlugField(max_length=70, unique=True, blank=True)
     icon = models.CharField(max_length=50, blank=True, help_text="Icon name used by the frontend, e.g 'mountain'")


     class Meta:
          db_table = "categories"
          ordering = ["name"]
          verbose_name_plural = "categories"

     def __str__(self):
          return self.name      
     
     def save(self, *args, **kwargs):
          if not self.slug:
               self.slug = slugify(self.name)
          super().save(*args, **kwargs)


class Activity(models.Model):
     name = models.CharField(max_length=60, unique=True)
     slug = models.SlugField(max_length=70, unique=True, blank=True)


     class Meta:
          db_table = "activities"
          ordering = ["name"]
          verbose_name_plural = "activities"

     def __str__(self):
          return self.name     
     
     def save(self, *args, **kwargs):
          if not self.slug:
               self.slug = slugify(self.name)
          super().save(*args, **kwargs) 



class Amenity(models.Model):
    """Parking, Toilets, Camping, Network coverage, Restaurants, Shops, Water, Fuel, Medical, ..."""
 
    name = models.CharField(max_length=60, unique=True)
    slug = models.SlugField(max_length=70, unique=True, blank=True)
    icon = models.CharField(max_length=50, blank=True)
 
    class Meta:
        db_table = "amenities"
        ordering = ["name"]
        verbose_name_plural = "amenities"
 
    def __str__(self):
        return self.name
 
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
 
 
class TransportMode(models.Model):
    """Personal car, Motorbike, Matatu, Taxi, Hiking (on foot), ..."""
 
    name = models.CharField(max_length=60, unique=True)
 
    class Meta:
        db_table = "transport_modes"
        ordering = ["name"]
 
    def __str__(self):
        return self.name
 
 
class PackingItem(models.Model):
    """Reusable catalogue: Water, Snacks, Hiking boots, Rain jacket, Hat, Power bank, ..."""
 
    name = models.CharField(max_length=60, unique=True)
 
    class Meta:
        db_table = "packing_items"
        ordering = ["name"]
 
    def __str__(self):
        return self.name
 
 
# The main entity

class Destination(models.Model):
    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MODERATE = "moderate", "Moderate"
        HARD = "hard", "Hard"
        EXTREME = "extreme", "Extreme"
 
    class RoadCondition(models.TextChoices):
        EXCELLENT = "excellent", "Excellent"
        GOOD = "good", "Good"
        FAIR = "fair", "Fair"
        POOR = "poor", "Poor"
        VERY_ROUGH = "very_rough", "Very rough"
 
    class BestSeason(models.TextChoices):
        DRY = "dry", "Dry season"
        RAINY = "rainy", "Rainy season"
        BOTH = "both", "Dry & rainy season"
 
    class Status(models.TextChoices):
        PENDING = "pending", "Pending review"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
 
    
    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True, blank=True)
    county = models.ForeignKey("locations.County", on_delete=models.PROTECT, related_name="destinations")
    subcounty = models.ForeignKey(
        "locations.SubCounty", on_delete=models.SET_NULL, null=True, blank=True, related_name="destinations"
    )
    categories = models.ManyToManyField(Category, related_name="destinations")
 
    #About 
    description = models.TextField(help_text="Long description")
    history = models.TextField(blank=True)
    why_visit = models.TextField(blank=True)
 
    #Location 
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    google_maps_url = models.URLField(blank=True)
    nearest_town = models.CharField(max_length=120, blank=True)
    distance_from_nairobi_km = models.PositiveIntegerField(null=True, blank=True)
    altitude_m = models.PositiveIntegerField(null=True, blank=True)
 
    # How to get there
    how_to_get_there = models.TextField(blank=True)
    road_condition = models.CharField(max_length=20, choices=RoadCondition.choices, blank=True)
    transport_modes = models.ManyToManyField(TransportMode, blank=True, related_name="destinations")
 
    #Best time to visit
    best_season = models.CharField(max_length=10, choices=BestSeason.choices, blank=True)
    good_for_sunrise = models.BooleanField(default=False)
    good_for_sunset = models.BooleanField(default=False)
 
    # Activities & difficulty 
    activities = models.ManyToManyField(Activity, blank=True, related_name="destinations")
    difficulty = models.CharField(max_length=10, choices=Difficulty.choices, default=Difficulty.MODERATE)
 
    #Costs (KES) 
    entry_fee = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    parking_fee = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    camping_fee = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    guide_fee = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
 
    # Amenities 
    amenities = models.ManyToManyField(Amenity, blank=True, related_name="destinations")
 
    #Safety
    has_wild_animals = models.BooleanField(default=False)
    has_slippery_rocks = models.BooleanField(default=False)
    has_flash_floods = models.BooleanField(default=False)
    has_steep_cliffs = models.BooleanField(default=False)
    security_notes = models.TextField(blank=True)
    emergency_contacts = models.TextField(blank=True, help_text="Ranger station, hospital, police, etc.")
 
    #Packing list 
    packing_items = models.ManyToManyField(PackingItem, blank=True, related_name="destinations")
    custom_packing_notes = models.TextField(blank=True)
 
    #Moderation / workflow 
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    submitted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="submitted_destinations"
    )
    approved_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="approved_destinations",
    )
    rejection_reason = models.TextField(blank=True)
 
    #  Denormalized stats (kept in sync by signals in reviews/media_gallery apps) 
    average_rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    review_count = models.PositiveIntegerField(default=0)
    views_count = models.PositiveIntegerField(default=0)
 
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
 
    class Meta:
        db_table = "destinations"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["status"]),
            models.Index(fields=["difficulty"]),
            models.Index(fields=["-created_at"]),
        ]
 
    def __str__(self):
        return self.name
 
    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name)
            slug = base_slug
            i = 1
            while Destination.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                i += 1
                slug = f"{base_slug}-{i}"
            self.slug = slug
        super().save(*args, **kwargs)
 
    @property
    def cover_photo(self):
        photo = self.photos.filter(is_cover=True, status="approved").first()
        return photo or self.photos.filter(status="approved").first()
 








