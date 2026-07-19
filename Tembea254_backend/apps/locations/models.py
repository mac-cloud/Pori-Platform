from django import models
from django.utils.text import slugify

class County(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=110, unique=True, blank=True)


    class Meta:
        db_table = "counties"
        ordering = ["name"]
        verbose_name_plural = "counties"

    def __str__(self):
        return self.name 

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)  


class SubCounty(models.Model):     
    county = models.ForeignKey(County, on_delete=models.CASCADE, related_name="subcounties")    
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=110, blank=True)


    class Meta:
        db_table = "subcounties" 
        ordering = ["ordering"]
        unique_together = ("county", "name")
        verbose_name_plural = "subcounties"

    def __str__(self):
        return f"{self.name}, {self.county.name}"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)        













